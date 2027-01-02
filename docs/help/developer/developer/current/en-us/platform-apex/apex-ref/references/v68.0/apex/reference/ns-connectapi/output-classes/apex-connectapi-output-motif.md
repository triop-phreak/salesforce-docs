---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f52c4d8a4aacc0074bc49892c54b5213181c6e1318dd26ca6324f472991efb98
title: ConnectApi.Motif
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-motif.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-motif.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0639cb9ed96654415172c74e4c3804f846d75252914ee041cc94019d3473c9bc
products:
  - Salesforce Platform
---

# ConnectApi.Motif

The motif properties contain URLs for small, medium, and large icons that indicate the Salesforce record type. Common record types are files, users, and groups, but all record types have a set of motif icons. Custom object records use their tab style icon. All icons are available to unauthenticated users so that, for example, you can display the motif icons in an email. The motif can also contain the record type’s base color.

The motif images are icons, not user uploaded images or photos. For example, every user has the same set of motif icons.

Custom object records use their tab style icon, for example, the following custom object uses the “boat” tab style:



```nolang
   "motif": {
      "color: "8C004C",
      "largeIconUrl": "/img/icon/custom51_100/boat64.png",
      "mediumIconUrl": "/img/icon/custom51_100/boat32.png",
      "smallIconUrl": "/img/icon/custom51_100/boat16.png",
      "svgIconUrl": null
   },
```

Users use the following icons:



```nolang
   "motif": {
      "color: "1797C0",
      "largeIconUrl": "/img/icon/profile64.png",
      "mediumIconUrl": "/img/icon/profile32.png",
      "smallIconUrl": "/img/icon/profile16.png",
      "svgIconUrl": null
   },
```

Groups use the following icons:



```nolang
   "motif": {
      "color: "1797C0",
      "largeIconUrl": "/img/icon/groups64.png",
      "mediumIconUrl": "/img/icon/groups32.png",
      "smallIconUrl": "/img/icon/groups16.png",
      "svgIconUrl": null
   },
```

Files use the following icons:



```nolang
  "motif": {
      "color: "1797C0",
      "largeIconUrl": "/img/content/content64.png",
      "mediumIconUrl": "/img/content/content32.png",
      "smallIconUrl": "/img/icon/files16.png",
      "svgIconUrl": null
   },
```

**note:** To view the icons in the previous examples, preface the URL with `https://instance_name`. For example, `https://instance_name/img/icon/profile64.png`.

| Name            | Type   | Description                                                                            | Available Version |
| --------------- | ------ | -------------------------------------------------------------------------------------- | ----------------- |
| `color`         | String | A hex value representing the base color of the record type, or `null`.                 | 29.0              |
| `largeIconUrl`  | String | A large icon indicating the record type.                                               | 28.0              |
| `mediumIconUrl` | String | A medium icon indicating the record type.                                              | 28.0              |
| `smallIconUrl`  | String | A small icon indicating the record type.                                               | 28.0              |
| `svgIconUrl`    | String | An icon in SVG format indicating the record type, or `null` if the icon doesn’t exist. | 34.0              |
