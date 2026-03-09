'use client'

import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'

export default function MapClient() {
  useEffect(() => {
    import('leaflet').then((L) => {
      const mapEl = document.getElementById('map')
      if (!mapEl || (mapEl as HTMLElement & { _leaflet_id?: number })._leaflet_id) return

      const map = L.default
        .map('map', { zoomControl: true, scrollWheelZoom: false })
        .setView([48.95, 21.95], 14)

      L.default
        .tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 })
        .addTo(map)

      const markerIcon = L.default.divIcon({
        className: '',
        html: `<svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="16" cy="16" r="14" stroke="#c9a84c" stroke-width="1.5" fill="#090d09" fill-opacity="0.85"/>
          <circle cx="16" cy="16" r="6" stroke="#c9a84c" stroke-width="1.5" fill="none"/>
          <line x1="16" y1="2" x2="16" y2="9" stroke="#c9a84c" stroke-width="1.5"/>
          <line x1="16" y1="23" x2="16" y2="30" stroke="#c9a84c" stroke-width="1.5"/>
          <line x1="2" y1="16" x2="9" y2="16" stroke="#c9a84c" stroke-width="1.5"/>
          <line x1="23" y1="16" x2="30" y2="16" stroke="#c9a84c" stroke-width="1.5"/>
          <circle cx="16" cy="16" r="2" fill="#c9a84c"/>
          <line x1="16" y1="30" x2="16" y2="40" stroke="#c9a84c" stroke-width="1.5" opacity="0.5"/>
        </svg>`,
        iconSize: [32, 40],
        iconAnchor: [16, 40],
        popupAnchor: [0, -42],
      })

      L.default
        .marker([48.95, 21.95], { icon: markerIcon })
        .addTo(map)
        .bindPopup(
          `<b style="font-family:'Share Tech Mono',monospace;font-size:0.72rem;letter-spacing:3px;color:#e0b84e">STRELNICA LACKOVCE</b>
           <br><span style="font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:1px;color:#9aa88e">Lackovce · Humenné</span>`
        )
        .openPopup()
    })
  }, [])

  return <div id="map" style={{ width: '100%', height: '100%' }} />
}
