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

## Enquiry form (optional)

<!-- Set formspree_id in _config.yml to enable this form; otherwise visitors see an email instruction. -->
{% if site.formspree_id %}
<form action="https://formspree.io/f/{{ site.formspree_id }}" method="POST" class="research-widget">
 <p><label>Your name<br><input name="name" required autocomplete="name"></label></p>
 <p><label>Your email<br><input name="email" type="email" required autocomplete="email"></label></p>
 <p><label>Enquiry type<br><select name="enquiry_type"><option>General enquiry</option><option>Research collaboration</option><option>Prospective postgraduate student</option><option>Science communication or outreach</option><option>Photography permissions</option></select></label></p>
 <p><label>Message<br><textarea name="message" rows="6" required></textarea></label></p>
 <button type="submit" class="btn btn--primary">Send enquiry</button>
</form>
{% else %}
For now, please use the professional email address listed above. A contact form can be enabled once a Formspree form ID is configured.
{% endif %}
