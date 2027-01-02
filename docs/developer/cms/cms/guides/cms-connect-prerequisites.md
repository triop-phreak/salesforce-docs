---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b27917bc8b0b614ea58e9cb4509287ec37df72ad524307f012fdae0df9369c4b
title: Before Using CMS Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-prerequisites.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb68d7aec69e51161f1fe95ab5f18c280b9610d8d74d5ed99b87ac348972ece2
products:
  - Salesforce CMS
---
# Before Using CMS Connect

Review these pointers and prerequisites before you connect your CMS to Experience Builder.

## Your HTTP Server Must Serve HTML Fragments

CMS Connect requires an HTTP server that can serve HTML fragments, either static or rendered on demand. Fragments can include headers, footers, components, CSS, or JavaScript.

## URLs in CSS and JavaScript Must Be Absolute

URLs in CSS and JavaScript must be absolute. Relative URLs in HTML are OK and are converted for you. CMS Connect appends host names and converts relative URLs to absolute URLs in these HTML tags and attributes.

- _\<img>_ tag _src_ attribute
- _\<audio>_ tag _src_ attribute
- _\<input>_ tag
- _\<button>_ tag
- _\<video>_ tag _src_ and _poster_ attributes
- _\<a>_ and _\<area>_ tags _href_ attribute
- _\<form>_ tag _action_ attribute
- _\<del>_, _\<ins>_, _\<blockquote>_, and _\<q>_ tags _cite_ attribute

## Site Host Must Be a Trusted Host in the Cross-Origin Resource Sharing (CORS) Header

CMS Connect uses Cross-Origin Resource Sharing (CORS) to access external content. Make sure to add Site Host to the list of trusted hosts in the CORS header in your CMS system.

CORS is a web standard for accessing web resources on different domains. CORS is a required technology to connect your CMS to Salesforce. It’s a technique for relaxing the same-origin policy, allowing JavaScript on a web page to consume a REST API served from a different origin. CORS allows JavaScript to pass data to the servers at Salesforce using CMS Connect.

To enable CORS in development environments, we recommend using a Chrome plugin. For production environments, review your CMS documentation on enabling CORS.

For more information about CORS, see [https://developer.mozilla.org/en-US/docs/Web/HTTP/Access_control_CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Access_control_CORS).

## Experience Builder Domains Must Be Allowlisted

The domains that you allowlist are unique to your org.

This table shows Experience Builder hostname formats.

| Domain                            | Hostname Pattern                                                               |
| --------------------------------- | ------------------------------------------------------------------------------ |
| Builder Preview (Production)      | `{MyDomainName}.preview.salesforce-experience.com`                             |
| Builder Live Preview (Production) | `{MyDomainName}live-preview.salesforce-experience.com`                         |
| Builder Preview (Sandbox)         | `{MyDomainName}--{SandboxName}.sandbox.preview.salesforce-experience.com`      |
| Builder Live Preview (Sandbox)    | `{MyDomainName}--{SandboxName}.sandbox.live-preview.salesforce-experience.com` |

## External Hosts Must Be Allowlisted

Content Security Policy (CSP) requires external hosts to be allowlisted appropriately. Script resources, such as JavaScript, must be allowlisted in the Security settings of Builder. Non-script resources, such as images and CSS, must be allowlisted in CSP Trusted Sites in your Salesforce org settings. CMS Connect attempts to allowlist hosts that it’s aware of for you, but it doesn’t capture links in imported content, for example.

**note:** CMS Connect (JSON) connections that use authenticated sources work only for authenticated users in your site.

## Some Tags and Scripts Aren’t Allowed

CMS Connect filters out the same HTML tags that Lightning Locker and Aura components do. Get familiar with them now to avoid surprises later.

**note:** This list includes tags and attributes that are known to be blocklisted. Some blocklisted tags and attributes may not be listed. Attributes are blocklisted regardless of their value.

### Prohibited Tags

- _\<applet>_
- _\<base>_
- _\<basefont>_
- _\<command>_
- _\<embed>_
- _\<frame>_
- _\<frameset>_
- _\<iframe>_
- _\<keygen>_
- _\<link>_
- _\<meta>_
- _\<noframes>_
- _\<noscript>_
- _\<object>_
- _\<param>_
- _\<script>_
- _\<title>_

### Prohibited Attributes

- _accept-charset_
- _accesskey_
- _allow_
- _async_
- _autocapitalize_
- _autofocus_
- _autoplay_
- _buffered_
- _challenge_
- _charset_
- _code_
- _codebase_
- _content_
- _contenteditable_
- _contextmenu_
- _controls_
- _data_
- _decoding_
- _defer_
- _dirname_
- _draggable_
- _dropzone_
- _form_
- _formaction_
- _http-equiv_
- _icon_
- _importance_
- _itemprop_
- _keytype_
- _kind_
- _language_
- _lazyload_
- _manifest_
- _minlength_
- _muted_
- _ping_
- _sandbox_
- _scoped_
- _slot_
- _spellcheck_
- _srcdoc_
- _srclang_
- _start_
- _target_
- _translate_
- _wrap_

## Some File MIME Types Aren’t Supported

Only these MIME types are supported.

- CONTENT_TYPES_HTML: 'text/html'
- CONTENT_TYPES_JS: 'application/javascript'
- CONTENT_TYPES_JSON: 'application/json'

## All CMS Servers Must Be Accessible via Unauthenticated HTTPS (HTTP Over SSL)

All CMS servers that you connect must be accessible via unauthenticated HTTPS (HTTP over SSL) to retrieve HTML and JavaScript. When you set up a CMS connection, the server URL that you enter must start with HTTPS to ensure that all required web communications remain private. An SSL certificate is required for unauthenticated HTTPS for all traffic between your servers and Salesforce.

## All JavaScript and CSS Must Be from the Same Source as HTML

All JavaScript and CSS files referenced by your HTML must point to your CMS source.

## Experience Workspaces Must Be Enabled

To use CMS Connect, you must have Experience Workspaces enabled. From Setup, go to **Digital Experiences** | **Settings**. Make sure that the **Enable Experience Workspaces** checkbox is selected.

## CMS Connect Org Perm Must Be On

CMS Connect is controlled by an org permission that’s turned on by default. If you’re not seeing CMS Connect in your Experience Workspaces, it’s possible that the permission is turned off. You can ask Salesforce Customer Support to turn it back on for you.

## See Also

- [_Salesforce Help_: CSP and Lightning Locker in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_overview.htm)
- [_Salesforce Help_: Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm)
