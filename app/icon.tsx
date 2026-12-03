import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#111827',
          borderRadius: '4px',
          position: 'relative',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
          fontWeight: 800,
          fontSize: '15px',
          letterSpacing: '-0.5px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '4px',
            right: '4px',
            width: '5px',
            height: '5px',
            backgroundColor: '#DC2626',
          }}
        />
        TF
      </div>
    ),
    {
      ...size,
    }
  );
}
