const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export async function POST(request) {
    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
        return Response.json({ error: "Image hosting is not configured." }, { status: 503 });
    }

    const formData = await request.formData();
    const image = formData.get("image");

    if (!(image instanceof File) || !image.type.startsWith("image/")) {
        return Response.json({ error: "Please upload a valid image file." }, { status: 400 });
    }

    if (image.size === 0 || image.size > MAX_IMAGE_SIZE) {
        return Response.json({ error: "Image must be larger than 0 bytes and no larger than 5 MB." }, { status: 413 });
    }

    const uploadData = new FormData();
    uploadData.append("image", image, image.name);

    const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        body: uploadData,
    });
    const result = await response.json();

    if (!response.ok || !result.success || typeof result.data?.url !== "string") {
        return Response.json({ error: result.error?.message || "ImgBB could not upload this image." }, { status: 502 });
    }

    return Response.json({ url: result.data.url });
}
