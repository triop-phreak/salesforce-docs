---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f46871f3fc11bc459b1fa2d9361eb65d5e2bf249650bb9affa9e1d287a4465ed
title: Template Dependency Syntax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/concept/bi-templatesdev-dependency-version-syntax.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-dependency-version-syntax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 587eea1773dc80e6635a8c3eaa10e73177fdf129d08ce9a4302da1a0a0208798
products:
  - CRM Analytics
---

# Template Dependency Syntax

The syntax you use to specify dependencies in the `template-info.json` file for `templateVersion` is flexible. The value can take on any of the following.

- Choose any version.
- A specific version.
- Versions greater than or less than the one indicated.

Here is the syntax:

1.  If no version is specified, any version found is used. If a version is specified, but no operator (for example, 3.0), only that version is used.
2.  If the operator is “=” (=3.0), only that version is used.
3.  If the operator is “\>” (\>3.0), any app with a version greater than the specified version is used
4.  If the operator is “\<” (\<3.0), any app with a version less than the specified version is used.
5.  If the operator is “\>=” (\>=3.0), any app with a version greater than or equal to the specified version is used.
6.  If the operator is “\<=” (\<=3.0), any app with a version less than or equal to the specified version is used.
