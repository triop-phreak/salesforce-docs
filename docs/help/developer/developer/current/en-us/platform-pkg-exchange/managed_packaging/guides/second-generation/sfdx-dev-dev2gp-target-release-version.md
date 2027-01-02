---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7f55de2d716c86ed62183975a665af10ceed4d8439b9730d517b4721d22edb7
title: Target a Specific Release for Your Second-Generation Managed Packages During Salesforce Release Transitions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev-dev2gp-target-release-version.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-target-release-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ac7730ad831c20939444b919c7a3cc074e6fe56713ccbfc63fc60f875b3762f
products:
  - AppExchange
---

# Target a Specific Release for Your Second-Generation Managed Packages During Salesforce Release Transitions

During major Salesforce release transitions, you can specify `preview` or `previous` when creating a package version. Specifying the release version for a package allows you to test upcoming features, run regression tests, and support customers regardless of which Salesforce release their org is on. Previously, you could only create package versions that matched the Salesforce release your Dev Hub org was on.

To create a package version based on a preview or previous Salesforce release version, create a scratch org definition file that includes either:

```nolang
{
    "release": "previous"
}
```

or

```nolang
{
    "release": "preview"
}
```

In the `sfdx-project.json` file, set the `sourceApiVersion` to correspond with the release version of the package version you’re creating. If you are targeting a previous release, any `sourceApiVersion` value below the current release is accepted.

Then when you create your package version, specify the scratch org definition file.

```nolang
sf package version create --package pkgA --definition-file config/project-scratch-def.json
```

Preview start date is when sandbox instances are upgraded. Preview end date is when all instances are on the GA release.

| Release Version | Preview Start Date | Preview End Date  |
| --------------- | ------------------ | ----------------- |
| Winter ’27      | August 30, 2026    | October 10, 2026  |
| Spring ’27      | January 10, 2027   | February 20, 2027 |
| Summer ’27      | May 9, 2027        | June 12, 2027     |
