(function () {
  const endpoint = "https://formsubmit.co/ajax/gloria@arvox-tech.com";

  window.submitArvoxInquiry = async function submitArvoxInquiry(form, source) {
    if (window.location.protocol === "file:") {
      throw new Error("Please submit from https://www.kizeaaudio.com, not the local file preview");
    }

    const data = new FormData(form);
    data.append("_subject", `New inquiry from ${source || "ARVOX website"}`);
    data.append("_template", "table");
    data.append("_captcha", "false");
    data.append("sourcePage", window.location.href);

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.success === false || result.success === "false") {
      const reason = result.message || "Inquiry delivery failed";
      throw new Error(reason);
    }

    return result;
  };
})();
