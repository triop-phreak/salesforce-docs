---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7053d5e0e9fc6ac379e4b5844bbe6b2f2eb69fb64e212973e369c888ded0de4
title: Import a DataWeave Library
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/import-dataweave-library.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/import-dataweave-library
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b818cfc7572ed6742074d357409a119d47f8b284acd8aabc6f6d7271cfc90fec
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Import a DataWeave Library

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Code Builder enables you to import DataWeave libraries from Exchange into your Mule
application.

A DataWeave library is a reusable package of DataWeave modules and mapping files, and resource
files, such as JSON, XML, and CSV.

You can import a DataWeave library the same way you import any other asset from Exchange:

1.  In Anypoint Code Builder, open the Command Palette by pressing Ctrl+Shift+p (Windows) or
    Cmd+Shift+p (Mac), and provide the following command:

    ```command
    MuleSoft: Import Asset from Exchange
    ```

    ![The command is highlighted in the Command Palette search results](/mulesoft/current/en-us/anypoint-code-builder/_images/import-asset-exchange-implementation.png)

2.  Select **DataWeave Library**.

    ![The DataWeave Library option is highlighted in a list of asset types](/mulesoft/current/en-us/anypoint-code-builder/_images/add-dw-library-from-exchange.png)

3.  Start typing the name of the DataWeave library you need, and press Enter for Anypoint Code
    Builder to suggest the assets that match your search, such as **DataWeave**:

    ![The DataWeave JWT Library is highlighted in a list of available DataWeave libraries](/mulesoft/current/en-us/anypoint-code-builder/_images/acb-dw-libraries.png)

4.  Select the DataWeave library.

5.  Select the version of the DataWeave library to import.

Anypoint Code Builder displays a message indicating that the dependency was successfully added.

## See Also

- [Sharing and Reusing Custom DataWeave Modules and Mappings](https://beta.docs.mulesoft.com/beta-dataweave/dataweave/2.4/dataweave-share-reuse)

- [Mock Data Using a DataWeave Library](https://docs.mulesoft.com/anypoint-code-builder/mock-data-using-dw-library)
