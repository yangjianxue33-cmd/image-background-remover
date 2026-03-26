export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // Only allow POST to /remove
    if (request.method !== 'POST' || url.pathname !== '/remove') {
      return new Response('Not Found', { status: 404 });
    }

    try {
      const formData = await request.formData();
      const imageFile = formData.get('image');
      
      if (!imageFile || !(imageFile instanceof File)) {
        return new Response(JSON.stringify({ error: 'No image provided' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // Forward to Remove.bg API
      const removeBgResponse = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST',
        headers: {
          'X-Api-Key': env.REMOVE_BG_API_KEY
        },
        body: formData
      });

      if (!removeBgResponse.ok) {
        const errorText = await removeBgResponse.text();
        console.error('Remove.bg error:', errorText);
        return new Response(JSON.stringify({ error: 'Background removal failed' }), {
          status: removeBgResponse.status,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      // Return the PNG image directly
      const imageBlob = await removeBgResponse.blob();
      return new Response(imageBlob, {
        headers: {
          'Content-Type': 'image/png',
          'Content-Disposition': 'attachment; filename="no-bg.png"'
        }
      });

    } catch (err) {
      console.error('Worker error:', err);
      return new Response(JSON.stringify({ error: 'Internal server error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
};