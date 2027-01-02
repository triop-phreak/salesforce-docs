---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1a983dc2fef821f340cb1421f58064ad89f68c0ea72a28493ae078380f9df51
title: generate Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/sf/generate/bi-cli-reference-analytics-generate-unified.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-generate-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00efc708eb56c01b32c9a1d81d7ab6bf7be6d33e18e388e1037fcb70db77f4ec
products:
  - CRM Analytics
---

# generate Commands

Generate simple Analytics assets.

-   **[analytics generate template](#analytics-generate-template)**  


    Generate a simple app template.


## analytics generate template

Generate a simple app template.

### Examples for analytics generate template

Generate the metadata files for a simple Analytics template file called _myTemplate_ in the _force-app/main/default/waveTemplates_ directory:

```nolang
sf analytics generate template --name myTemplate --output-dir force-app/main/default/waveTemplates
```

### Command Syntax

- `sf analytics generate template`

    - : [`--json`]

      [`--flags-dir`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      [`-d` OUTPUTDIR]

      [`-n` NAME]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--flags-dir`

    - : Optional

      Import flag values from a directory.

      Type: filepath

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-d` | `--output-dir` OUTPUTDIR

    - : Optional

      The location can be an absolute path or relative to the current working directory. The default is the current directory

      Type: filepath

- `-n` | `--name` NAME

    - : Required

      The name to give to the generated Analytics template.

      Type: string

