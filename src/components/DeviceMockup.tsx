type DeviceMockupProps = {
  src: string
  alt: string
  device: 'phone' | 'laptop'
}

export function DeviceMockup({ src, alt, device }: DeviceMockupProps) {
  if (device === 'phone') {
    return (
      <div className="device-mockup device-mockup-phone">
        <div className="device-phone-frame">
          <span className="device-phone-island" aria-hidden="true" />
          <img src={src} alt={alt} />
        </div>
      </div>
    )
  }

  return (
    <div className="device-mockup device-mockup-laptop">
      <div className="device-laptop-screen">
        <img src={src} alt={alt} />
      </div>
      <span className="device-laptop-base" aria-hidden="true" />
    </div>
  )
}
