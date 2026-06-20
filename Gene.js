const promptInput = document.getElementById("prompt");
const countInput = document.getElementById("count");
const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const gallery = document.getElementById("gallery");
const loader = document.getElementById("loader");
const themeBtn = document.getElementById("themeBtn");

generateBtn.addEventListener("click", generateImages);
clearBtn.addEventListener("click", () => gallery.innerHTML = "");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    themeBtn.innerText = "☀ Light Mode";
  } else {
    themeBtn.innerText = "🌙 Dark Mode";
  }
});

async function generateImages() {
  const prompt = promptInput.value.trim();
  const count = parseInt(countInput.value);

  if(prompt === ""){
    alert("Please enter a prompt.");
    return;
  }

  if(count < 1 || count > 8 || isNaN(count)){
    alert("Enter a number between 1 and 8.");
    return;
  }

  gallery.innerHTML = "";
  loader.style.display = "block";

  try {
    for(let i = 1; i <= count; i++) {
      // Reliable Working Image API
      let imageUrl = `https://picsum.photos/400/300?random=${Date.now()+i}`;

      const card = document.createElement("div");
      card.classList.add("card");

      const img = document.createElement("img");
      img.src = imageUrl;
      img.alt = "Generated Image";

      // if image fails load
      img.onerror = function(){
        this.src = "https://via.placeholder.com/400x300?text=Image+Not+Available";
      };

      // Changed from <a> to <button> for better click handling
      const downloadBtn = document.createElement("button");
      downloadBtn.innerText = "Download";
      downloadBtn.className = "download-btn"; // Added class in case you want to style it in CSS
      
      // Add click event to trigger the forced download
      downloadBtn.addEventListener("click", async () => {
        const originalText = downloadBtn.innerText;
        downloadBtn.innerText = "Downloading...";
        downloadBtn.disabled = true;

        // Clean up the prompt to make a valid file name
        const safeName = prompt.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const filename = `${safeName}_${i}.jpg`;

        await forceDownload(imageUrl, filename);

        downloadBtn.innerText = originalText;
        downloadBtn.disabled = false;
      });

      card.appendChild(img);
      card.appendChild(downloadBtn);

      gallery.appendChild(card);
    }
  } catch(error){
    alert("Failed to load images.");
  }

  loader.style.display = "none";
}

// Helper function to force download an image URL
async function forceDownload(imageUrl, filename) {
  try {
    // Fetch the image as raw data (Blob)
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    
    // Create a temporary local URL for the blob
    const blobUrl = URL.createObjectURL(blob);
    
    // Create an invisible anchor tag, click it, and remove it
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    // Clean up the blob URL to free up memory
    URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error("Download failed:", error);
    // Fallback: If CORS blocks the fetch, open it in a new tab as a backup
    window.open(imageUrl, "_blank");
  }
}


