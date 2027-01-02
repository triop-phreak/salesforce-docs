---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 834e56b9e2576c62bd92802ba72116c47931e0ed6c886f961d9d807a122c1f20
title: Upload a File to Your Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/data/sfdx-dev-data-upload.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-data-upload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0caae793d6cd4cd4fbdc0577174d5da098f736d6b421e5932a896d301fd99f99
products:
  - Salesforce Platform
---

# Upload a File to Your Org

Use the `data create` file CLI command to upload a local file to your org. The file is uploaded to the ContentDocument standard object; when the command finishes it outputs the new record ID. In the Salesforce UI, the uploaded file is available from the Files tab. The command always creates a new file in the org; you can’t update an existing file. If you create a file with the name of an existing file, a new duplicate record is created.

This simple example shows how to upload the file called `astro.png` to an org with the alias `new-scratch-org`:

```nolang
sf data create file --file astro.png --target-org new-scratch-org
```

By default, the `Title` field of the new ContentDocument record is the same as the name of the file (without the extension). In the example, the title is `astro`. Use the `--title` flag to give it a new title:

```nolang
sf data create file --file astro.png --title "Astro Running" --target-org new-scratch-org
```

By default, the uploaded file isn’t attached to a Salesforce record, such as an account or contact. If you know the ID of the record to which you want to attach the uploaded file, specify it with the `--parent-id` flag. This example attaches the file to a contact because the ID starts with `003`:

```nolang
sf data create file --file astro.png --parent-id 003O300000WLdtwIAD --title "Astro Running" --target-org new-scratch-org
```

**See Also**

- [_Salesforce CLI Command Reference_: data Commands](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_data.html)
- [_Object Reference for the Salesforce Platform_: ContentDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocument.htm)
