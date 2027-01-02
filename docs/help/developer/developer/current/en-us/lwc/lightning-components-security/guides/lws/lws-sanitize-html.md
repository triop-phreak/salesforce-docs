---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a846b834a422368d0930befa83c5217cde00b12e34bab8de63eb2bb0eeb18eec
title: HTML Allowlist for Lightning Web Security
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-sanitize-html.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-sanitize-html.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b71a836ed80cb6d34c3eed7e66532b7ffb86a4b636d509012c68791266eeac46
products:
  - Security
---
# HTML Allowlist for Lightning Web Security

**important:** LWS doesn’t [sanitize](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-sanitize.md) input text. It only filters HTML strings that components inserted into the DOM. Your code must validate or sanitize any user input.

Here’s a list of allowed HTML elements that are retained in the DOM after sanitization. Lightning Web Security (LWS) removes HTML elements that aren’t in this list.

- `a, abbr, acronym, address, area, article, aside, audio`
- `b, bdi, bdo, big, blockquote, body, br, button`
- `caption, canvas, center, cite, code, col, colgroup, command`
- `datalist, dd, del, details, dfn, dir, div, dl, dt`
- `em`
- `fieldset, figure, figcaption, footer, form`
- `h1, h2, h3, h4, h5, h6, head, header, hgroup, hr`
- `i, iframe, img, input, ins`
- `keygen, kbd`
- `label, legend, li`
- `map, mark, menu, meter`
- `nav`
- `ol, optgroup, option, output`
- `p, pre, progress`
- `q`
- `rp, rt, ruby`
- `s, samp, section, select, small, source, span, strike, strong, style, sub, summary, sup`
- `table, tbody, td, textarea, tfoot, th, thead, time, tr, track, tt`
- `u, ul`
- `var, video`
- `wbr`

For example, this code contains a `<script>` tag, which isn’t allowed.

```html
<div>
  <script>
    alert(1);
  </script>
</div>
```

After sanitization, it becomes:

```html
<div></div>
```
