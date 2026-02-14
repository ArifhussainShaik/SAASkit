# Homepage Testimonial Wall

This document collects all client testimonials used on the homepage testimonial wall and explains how they map into the `testimonialsWall` data array and `TestimonialsWall` component.

## Data shape

Each testimonial in code follows this structure:

- `name` – Client name
- `country` – Client location
- `quote` – Full testimonial text
- `highlight` – Short key sentence we emphasize on the card

## Testimonials (text source)

### PowerHouse LA (USA)
**Full:** Arif did an excellent job. He showed up on time and communicated clearly throughout the project. His work was clean and professional. He solved problems quickly and never cut corners. The final result exceeded my expectations. I would hire him again without hesitation. Highly recommended.

**Highlight:** The final result exceeded my expectations. I would hire him again without hesitation.

---

### Scuba Master (Saudi Arabia)
**Full:** Arif is highly recommended for Google Business Profile reinstatement. Our three profiles had been suspended for over three months, and he successfully recovered them within a week. Thank you, Arif!

**Highlight:** Our three profiles had been suspended for over three months, and he successfully recovered them within a week.

---

### Kregg (USA)
**Full:** Arif worked a miracle in less than 24 hours getting our GMB listing out of suspension. I had already tried multiple appeals and even reached out to the Google community with no success. Arif knew exactly what to do, handled everything quickly, and communicated clearly throughout the process. If you ever find yourself stuck in Google 'hell,' this is the guy to call. Highly recommended!

**Highlight:** Arif worked a miracle in less than 24 hours getting our GMB listing out of suspension.

---

### Sam (USA)
**Full:** He was really a pleasure to work with, very professional and thorough. I would definitely hire him again. Thank you!

**Highlight:** Very professional and thorough. I would definitely hire him again.

---

### Liqued liner (USA)
**Full:** Google My Business expert needed to list business with multiple locations, previously denied listing. Arif got us listed successfully.

**Highlight:** Arif got our multi‑location business listed successfully after previous denials.

---

### Salem Al-amri (USA)
**Full:** Practical and quick to respond. His work is excellent, very patient, and masterful in his work. Thank you, Mr. Aref.

**Highlight:** Practical and quick to respond. His work is excellent and very patient.

---

### hassakhan736 (United Kingdom)
**Full:** Brilliant service – within a day, my business was reinstated. Highly recommended.

**Highlight:** Brilliant service – within a day, my business was reinstated.

---

### harryhermanan (Indonesia)
**Full:** My account became active again after 3 days I contacted Arif. My account was suspended for a very long time even after I already submitted an appeal to Google, and I was just frustrated about it. Thank you Arif, will definitely use his service in the future.

**Highlight:** My account became active again after 3 days I contacted Arif.

---

### anita8911 (United States)
**Full:** Thank you for your help and professionalism!

**Highlight:** Help and professionalism!

---

### asadjay (United States)
**Full:** He is the best expert who can reinstate your suspended Google My Business profile and GMB listing.

**Highlight:** Best expert to reinstate your suspended Google My Business profile.

---

### kiwigirlontour (Australia)
**Full:** So simple! Would highly recommend.

**Highlight:** So simple! Would highly recommend.

---

### samfredi (United Kingdom)
**Full:** Arif Shaik is TOP‑NOTCH! His work in Local SEO exceeded expectations with remarkable professionalism and data depth, making a real impact. Plus, his politeness, proactive communication, and level of cooperation were simply outstanding.

**Highlight:** His work in Local SEO exceeded expectations with remarkable professionalism and data depth.

---

### jbowens26 (United States)
**Full:** Superior work. Will work with him in the future.

**Highlight:** Superior work. Will work with him in the future.

---

### kiwigirlontour (Australia, second review)
**Full:** I absolutely encourage everybody to use this service – after months of trying to do it myself, it was done in days!

**Highlight:** After months of trying to do it myself, it was done in days!

---

### altanaka3000 (South Africa)
**Full:** Arif Shaik truly exceeded my expectations with his innovative approach to Local SEO. His proactive communication and politeness made the collaboration seamless, and he delivered everything on time. Highly recommend working with him!

**Highlight:** Truly exceeded my expectations with his innovative approach to Local SEO.

---

### anita8911 (United States, second review)
**Full:** Excellent service! I am beyond happy and grateful for your help. I am looking forward to working with you in the future! Highly recommend.

**Highlight:** Excellent service! I am beyond happy and grateful for your help.

---

### acfuller86 (United States)
**Full:** Very good, understood my needs and was successful in restoring my Google Business profile. I highly recommend—fast, affordable, effective, great communication. If you need Google Business profile help, I wouldn't look any further. This guy is an expert!

**Highlight:** Successful in restoring my Google Business profile—fast, affordable, effective, great communication.

---

### sterling4ever (United States)
**Full:** I cannot express how grateful I am for the outstanding service I received in getting my Google Business profile reinstated. After struggling with this issue on my own for months, I reached out to Arif and they worked their magic! The process was smooth and efficient—within just a few days, my profile was back up and running. They were professional, knowledgeable, and clearly understood the intricacies of Google's systems. Communication was excellent throughout, and they kept me informed at every step of the way. If you're having trouble with your Google Business profile, look no further. I highly recommend Arif for their expertise and dedication. They truly went above and beyond to help me.

**Highlight:** Within just a few days, my profile was back up and running after months of struggling on my own.

---

### Fletcher Law (USA)
**Full:** Our law firm faced a hard suspension due to our serviced office location. We were completely stuck and didn't know what to do. Arif handled everything professionally and recovered our profile with proper documentation in just 7 days. His expertise with complex suspension cases is outstanding.

**Highlight:** Hard suspension recovered with proper documentation in just 7 days.

---

### Front Porch Solutions (USA)
**Full:** We're a service area business and ran into video verification issues that kept getting rejected. After weeks of trying on our own, we hired Arif. He successfully escalated our case and got us verified in 29 days. Finally back on Google Maps!

**Highlight:** Successfully escalated and verified our service area business in 29 days.

---

### LV Psychic Reading (USA)
**Full:** We got hit with a licensed service policy violation and thought we were done. Arif helped us with compliance documentation and set up a fresh account properly. The entire recovery took 29 days and we're now fully compliant and active.

**Highlight:** Recovered from policy violation with compliance documentation in 29 days.

---

### Dental Clinic (USA)
**Full:** We have multiple locations and ran into a duplicate profile issue that triggered a quality violation. Arif identified the problem, merged our profiles correctly, and got us reinstated in just 15 days. Our patients can find us again!

**Highlight:** Duplicate profile issue resolved and reinstated in just 15 days.

---

## Usage in Code

These testimonials are used in the `TestimonialsWall` component located at `components/TestimonialsWall.tsx`. The component displays them in a responsive masonry layout with animated scrolling columns.

Each testimonial card shows:
- Client name and country (with flag emoji)
- The highlighted key sentence in larger, bold text
- The full quote in smaller text below

The component is imported and displayed on the homepage at `app/page.tsx`.
