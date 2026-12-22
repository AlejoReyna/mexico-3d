import { Map as Atlas, Marker, NavigationControl, Popup, ScaleControl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { City } from './main'

const labels: [string, number, number, number?][] = [
  ['Monterrey', -100.31, 25.69], ['Guadalajara', -103.35, 20.67],
  ['Mérida', -89.62, 20.97], ['Chihuahua', -106.07, 28.63],
  ['Tijuana', -117.04, 32.51], ['Hermosillo', -110.96, 29.07],
  ['Oaxaca', -96.73, 17.07], ['Morelia', -101.19, 19.7, 3.7],
  ['Veracruz', -96.14, 19.17, 3.7], ['Acapulco', -99.89, 16.85, 3.7],
  ['La Paz', -110.31, 24.14, 3.6], ['Ciudad Juárez', -106.48, 31.74, 3.6],
  ['Culiacán', -107.39, 24.81, 3.7], ['Durango', -104.65, 24.03, 3.7],
  ['Tampico', -97.86, 22.23, 3.7], ['Cancún', -86.85, 21.16, 3.7],
  ['Tuxtla Gutiérrez', -93.12, 16.75, 3.7], ['León', -101.68, 21.12, 3.7],
  ['Torreón', -103.43, 25.54, 3.6], ['Puebla', -98.21, 19.04, 6],
  ['Golfo de México', -92.2, 24.8], ['Océano Pacífico', -111, 18.5],
]

export function renderMap(container: HTMLElement, cities: City[]) {
  // 512 pixels per world at zoom zero. Allow for latitude in Web Mercator.
  const overview = () => Math.log2(Math.max(1, Math.min(container.clientWidth / 35, container.clientHeight / 23.5)) * 360 / 512)
  const center: [number, number] = [-102.5, 23.2]
  const map = new Atlas({
    container, center, zoom: overview(), minZoom: overview(), maxZoom: 6.3,
    trackResize: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, attributionControl: false,
    maxBounds: [[-140, 0], [-65, 45]],
    style: {
      version: 8,
      sources: {
        earth: { type: 'image', url: './mexico.webp', coordinates: [[-140, 45], [-65, 45], [-65, 0], [-140, 0]] },
      },
      layers: [{ id: 'relieve', type: 'raster', source: 'earth', paint: { 'raster-fade-duration': 0 } }],
    },
  })
  map.touchZoomRotate.disableRotation()
  map.addControl(new NavigationControl({ showCompass: false }), 'top-left')
  map.addControl(new ScaleControl({ unit: 'metric' }), 'bottom-left')
  const popup = new Popup({ anchor: 'bottom', offset: 23, maxWidth: '260px', focusAfterOpen: false, className: 'projects' })
  // A hidden container would make MapLibre substitute its default 400 px canvas.
  const observer = new ResizeObserver(() => {
    if (!container.clientWidth || !container.clientHeight) return
    const national = map.getZoom() <= map.getMinZoom() + 0.01
    map.resize()
    map.setMinZoom(overview())
    if (national) map.jumpTo({ center, zoom: overview() })
  })
  observer.observe(container)
  map.on('remove', () => observer.disconnect())
  document.querySelector<HTMLElement>('#reset')!.onclick = () => {
    popup.remove()
    map.flyTo({ center, zoom: overview(), duration: 850 })
  }

  const groups = new Map<string, City[]>()
  for (const city of cities) {
    const key = city.center.join(',')
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(city)
  }
  const pins: HTMLElement[] = []
  for (const group of groups.values()) {
    const city = group[0]
    const button = document.createElement('button')
    button.className = 'pin'
    button.textContent = city.state === 'Ciudad de México' ? 'CDMX' : city.name.split(' · ')[0]
    button.setAttribute('aria-label', 'Ver proyectos: ' + group.map(item => item.name).join(', '))
    button.onclick = event => {
      event.stopPropagation()
      const list = document.createElement('div')
      for (const item of group) {
        const a = document.createElement('a')
        a.href = '#proyecto-' + item.id
        a.textContent = item.name + ' ↓'
        a.onclick = () => popup.remove()
        list.append(a)
      }
      map.flyTo({ center: city.center, zoom: 5.65, offset: [0, 50], duration: 950 })
      popup.setLngLat(city.center).setDOMContent(list).addTo(map)
    }
    new Marker({ element: button, anchor: 'left', offset: [-11, 0] }).setLngLat(city.center).addTo(map)
    pins.push(button)
  }

  const names = labels.map(([name, lng, lat, zoom = 0]) => {
    const element = document.createElement('span')
    element.textContent = name
    element.className = name.includes(' ') && /^(Océano|Golfo)/.test(name) ? 'sea' : 'town'
    container.append(element)
    return { element, lng, lat, zoom }
  })
  function placeNames() {
    const bounds = container.getBoundingClientRect()
    const taken = [...pins, ...document.querySelectorAll<HTMLElement>('#reset, .maplibregl-ctrl-group, .maplibregl-ctrl-scale')].map(el => el.getBoundingClientRect())
    for (const { element, lng, lat, zoom } of names) {
      const { x, y } = map.project([lng, lat])
      const left = bounds.left + x - element.offsetWidth / 2
      const top = bounds.top + y - element.offsetHeight
      const right = left + element.offsetWidth
      const visible = map.getZoom() >= zoom && left > bounds.left && right < bounds.right &&
        top > bounds.top && y < bounds.height &&
        !taken.some(box => right + 6 > box.left && left - 6 < box.right && top < box.bottom + 5 && top + element.offsetHeight + 5 > box.top)
      element.style.visibility = visible ? 'visible' : 'hidden'
      if (visible) {
        element.style.transform = 'translate(' + Math.round(left - bounds.left) + 'px,' + Math.round(top - bounds.top) + 'px)'
        taken.push(new DOMRect(left, top, element.offsetWidth, element.offsetHeight))
      }
    }
  }
  map.on('move', placeNames)
  map.on('moveend', placeNames)
  map.on('load', placeNames)
  document.fonts.ready.then(placeNames)
}
