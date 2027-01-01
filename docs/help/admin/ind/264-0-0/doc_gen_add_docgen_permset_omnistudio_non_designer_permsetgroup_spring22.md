---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d12b70c26009880e69ccf21c5f80a670d0c9bcbe73a623daf535875ea6fab0d
title: Add a DocGen Permission Set to the Omnistudio Non-Designer Permission Set Group for Omnistudio Document Generation Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_add_docgen_permset_omnistudio_non_designer_permsetgroup_spring22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_docgen_permset_omnistudio_non_designer_permsetgroup_spring22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5460000f2c2d0e20ce2adcb72cfe155beb37d7b12a24d2b13efa039a92443277
description: To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.
products:
  - Omnistudio Document Generation
release: "264"
---
# Add a DocGen Permission Set to the Omnistudio Non-Designer Permission Set Group for Omnistudio Document Generation Spring '22

To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.

In the Omnistudio post-installation instructions, you created a Permission Set Group for Omnistudio Non-Designer users. For more information see [Omnistudio Post-Installation Tasks for Spring '22](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_post_installation_tasks_for_spring22_7838.htm&type=5). In this procedure you add a DocGen Permission Set to this Permission Set Group.

This procedure applies if the same users are Omnistudio Non-Designers and DocGen Non-Designers.

1. From Setup, enter perm in the Quick Find box, then select **Permission Set Groups**.
2. Click the API Name of the Permission Set Group you created for Omnistudio Non-Designer users.
3. Click **Permission Sets in Group**, then click **Add Permission Set**.
4. Check the box for **DocGen Runtime User** , **Omnistudio User** and click **Add**.
5. If a **review the following license assignment** prompt appears, click **Continue**.
6. Click **Done**.