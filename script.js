async function generateImage() {
  const prompt = document.getElementById("prompt").value.trim();
  const style = document.getElementById("style").value;
  const size = document.getElementById("size").value;
  const seed = Number(document.getElementById("seed").value || 0);
  const status = document.getElementById("status");
  const result = document.getElementById("result");

  if (!prompt) {
    status.textContent = "Please write a prompt first.";
    return;
  }

  const [width, height] = size.split("x").map(Number);
  status.textContent = "Generating image...";
  result.innerHTML = "";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        prompt: `${prompt}, ${style} style`,
        width,
        height,
        seed,
        steps: 4
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Image generation failed.");
    }

    const img = document.createElement("img");
    img.src = `data:image/png;base64,${data.base64}`;
    img.alt = "Generated image";
    result.appendChild(img);
    status.textContent = "Image generated successfully.";
  } catch (error) {
    status.textContent = error.message;
  }
}
