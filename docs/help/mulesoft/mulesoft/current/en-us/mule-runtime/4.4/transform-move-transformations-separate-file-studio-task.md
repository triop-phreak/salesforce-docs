---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2808d0567fc214c10059cb7aa3cb878779375002c979387fa999f0bdc6cfad59
title: Move Transformation to Separate Files (Anypoint Studio)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.4/transform-move-transformations-separate-file-studio-task.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.4/transform-move-transformations-separate-file-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8c020430c36fd2bce85a714e71745be5f05f25e99e8d6f7f456242e09ed90488
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
---
product: Mule Runtime
version: 4.4
---

# Move Transformation to Separate Files (Anypoint Studio)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

By default, the DataWeave code from a Transform Message component is expressed inline within your
Mule XML file. You can instead keep each in a separate file ( `.dwl` ) and have your XML reference
them. These files are packaged with your Mule application when built.

To export the DataWeave code to a `.dwl` file:

1.  Click the **Edit Current Target** button.

    ![edit target](/mulesoft/current/en-us/mule-runtime/4.4/_images/dw-multiple-outputs-edit.png)

2.  Select the **File** radio button.

    ![external file 2](/mulesoft/current/en-us/mule-runtime/4.4/_images/dataweave-externalfile2.png)

    - Type a name for your `.dwl` file.

    - Click **OK**.

A file is created under the `src/main/resources` folder in your project containing your DataWeave
code.

## See Also

[DataWeave Language](https://docs.mulesoft.com/mule-runtime/4.4/dataweave)

[Transform Message Component](https://docs.mulesoft.com/mule-runtime/4.4/transform-component-about)
