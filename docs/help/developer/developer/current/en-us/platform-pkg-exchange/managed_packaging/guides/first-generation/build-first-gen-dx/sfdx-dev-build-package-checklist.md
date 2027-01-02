---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a81b58cdb4e01c41461d795f28b9ecf93851b286347d5b6d97f8dfde81c004bd
title: Packaging Checklist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/build-first-gen-dx/sfdx-dev-build-package-checklist.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-build-package-checklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e27379bfe8be99bd815ae22ffafcd425fb312dcf9948105679f0a5da0e008a1
products:
  - AppExchange
---

# Packaging Checklist

Ready to deploy your packaging metadata and start creating a package? Take a few minutes to verify that you covered the items in this checklist, and you’re good to go.

1.  Link the namespace of each package you want to work with to the Dev Hub org.
2.  Copy the metadata of the package from your version control system to a local project.
3.  Update the config files, if needed.

    For example, to work with managed packages, sfdx-project.json must include the namespace.

    ```nolang
    "namespace": "acme_example",

    ```

4.  (Optional) Create an alias for each org you want to work with.

    If you haven’t yet created an alias for each org, consider doing that now. Using aliases is an easy way to switch between orgs when you’re working in the CLI.

5.  Authenticate the Dev Hub org.
6.  Create a scratch org.

    A scratch org is different than a sandbox org. You specify the org shape using project-scratch.json. To create a scratch org and set it as the `defaultusername` org, run this command from the project directory.

    ```nolang
    sf org create scratch --definition-file config/project-scratch-def.json
    ```

7.  Push source to the scratch org.
8.  Update source in the scratch org as needed.
9.  Pull the source from the scratch org if you used declarative tools to make changes there.

With these steps complete, you’re ready to deploy your package metadata to the packaging org.
