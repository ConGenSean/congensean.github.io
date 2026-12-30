---
title: "Contact"
permalink: /contact/
layout: single
author_profile: true
---

# Get in touch

I'm interested in connecting with people who share an interest in biodiversity, evolutionary biology, conservation and science communication. Whether you're considering a research collaboration, postgraduate study or an outreach event, please feel free to get in touch.

## Contact details

**Dr Sean Buckley**  
Lecturer  
Edith Cowan University  
Western Australia

**Email:** s.buckley@ecu.edu.au

<!-- Replace placeholders with verified URLs. -->

**Professional profiles**

- [ECU staff/research profile](https://www.ecu.edu.au/schools/science/staff/profiles/lecturers/dr-sean-buckley) <!-- Replace # -->
- [Google Scholar](https://scholar.google.com.au/citations?user=4lbh5MoAAAAJ&hl=en) <!-- Replace # -->
- [ORCID](https://orcid.org/0000-0003-4929-6693) <!-- Replace # -->
- [LinkedIn](https://www.linkedin.com/in/sean-buckley-b9a3a9176/) <!-- Optional; replace # or remove -->

## What are you contacting me about?

### Research and collaboration

For research partnerships, collaborative projects and discussions about genetics, genomics, evolution and conservation. Suggested subject: **Research collaboration enquiry**.

### Postgraduate research

For Honours, Masters and PhD enquiries, please include your background, interests and a CV or transcript. Suggested subject: **Prospective research student enquiry**.

### Science communication and outreach

For speaking invitations, school or community events, media enquiries and industry partnerships, please include the audience, format, date and location. Suggested subject: **Science communication enquiry**.

### General enquiries

For other questions about my work, please use the contact email above.

<!-- Optional: replace with a mailto button once the email address is confirmed. -->

<h2>Contact Form</h2>

<p>
  Please complete the form below if you would like to
  discuss research opportunities, collaborations,
  science communication or other enquiries.
</p>

{% if site.formspree_id %}

<form
  id="contact-form"
  action="https://formspree.io/f/{{ site.formspree_id }}"
  method="POST"
  class="contact-form"
>

  <!-- NAME -->

  <div class="form-group">

    <label for="contact-name">
      Your Name <span class="required">*</span>
    </label>

    <input
      type="text"
      id="contact-name"
      name="name"
      placeholder="Your full name"
      autocomplete="name"
      required
    >

  </div>


  <!-- EMAIL -->

  <div class="form-group">

    <label for="contact-email">
      Email Address <span class="required">*</span>
    </label>

    <input
      type="email"
      id="contact-email"
      name="email"
      placeholder="your.email@example.com"
      autocomplete="email"
      required
    >

  </div>


  <!-- ENQUIRY TYPE -->

  <fieldset class="form-group enquiry-options">

    <legend>
      Nature of Enquiry <span class="required">*</span>
    </legend>

    <p class="form-help">
      Please select one or more options.
    </p>

    <label class="checkbox-option">
      <input
        type="checkbox"
        name="enquiry_type"
        value="Research Collaboration"
      >
      Research Collaboration
    </label>

    <label class="checkbox-option">
      <input
        type="checkbox"
        name="enquiry_type"
        value="Postgraduate Supervision"
      >
      Postgraduate Supervision
    </label>

    <label class="checkbox-option">
      <input
        type="checkbox"
        name="enquiry_type"
        value="Communication and Outreach"
      >
      Communication and Outreach
    </label>

    <label class="checkbox-option">
      <input
        type="checkbox"
        name="enquiry_type"
        value="Media Enquiries"
      >
      Media Enquiries
    </label>

    <label class="checkbox-option">
      <input
        type="checkbox"
        name="enquiry_type"
        value="General Enquiries"
      >
      General Enquiries
    </label>

  </fieldset>


  <!-- MESSAGE -->

  <div class="form-group">

    <label for="contact-message">
      Your Message <span class="required">*</span>
    </label>

    <textarea
      id="contact-message"
      name="message"
      rows="7"
      placeholder="Please provide some details about your enquiry..."
      required
    ></textarea>

  </div>


  <!-- SUBMIT -->

  <div class="form-submit">

    <button
      type="submit"
      class="btn btn--primary"
    >
      Send Enquiry
    </button>

  </div>

</form>

{% else %}

<p>
  The contact form is currently unavailable.
  Please contact me using the email address above.
</p>

{% endif %}

<script
  src="{{ '/assets/js/contact-form.js' | relative_url }}"
  defer>
</script>
