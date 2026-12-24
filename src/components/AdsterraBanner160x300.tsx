'use client';

export default function AdsterraBanner160x300() {
  const adHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { margin: 0; padding: 0; overflow: hidden; display: flex; justify-content: center; }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key': '4a5f32a2d99b481bc4bd0a82cdee6fa1',
            'format': 'iframe',
            'height': 300,
            'width': 160,
            'params': {}
          };
        </script>
        <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/4a5f32a2d99b481bc4bd0a82cdee6fa1"></script>
      </body>
    </html>
  `;

  return (
    <div className="my-6 flex justify-center">
      <iframe
        title="Advertisement"
        srcDoc={adHtml}
        width={160}
        height={300}
        scrolling="no"
        frameBorder="0"
        style={{ border: 'none', overflow: 'hidden', width: '160px', height: '300px' }}
      />
    </div>
  );
}
