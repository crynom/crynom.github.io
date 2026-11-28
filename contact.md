---
layout: post
title: Contact
permalink: /contact/
---

Want to reach me for some reason? Please drop a message below! Don't forget to leave a reply address if you want me to respond.

{% if site.contact_form_endpoint != "" and site.contact_form_endpoint %}
<form class="contact" action="{{ site.contact_form_endpoint }}" method="POST">
  <label for="c-name">name <span class="opt">(optional)</span></label>
  <input id="c-name" type="text" name="name" autocomplete="name">

  <label for="c-email">email <span class="opt">(optional, only if you want a reply)</span></label>
  <input id="c-email" type="email" name="email" autocomplete="email">

  <label for="c-msg">message</label>
  <textarea id="c-msg" name="message" rows="8" required></textarea>

  <!-- Spam trap: hidden from people, bots fill it in, and the provider discards those submissions. -->
  <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <input type="hidden" name="_subject" value="Yap City contact form">

  <button type="submit">send</button>
</form>
{% else %}
*The contact form is coming soon.*
{% endif %}
