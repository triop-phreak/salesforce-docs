---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ea1623f394673bb7d43e661f0766868d37996ed8a8e412066b608657d11b64
title: Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_add_docgen_perm_sets_os_designer_perm_set_group_os_doc_gen_summer22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_docgen_perm_sets_os_designer_perm_set_group_os_doc_gen_summer22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c920e1c7fecc8641108d4e994f64c48a0af22ab8176a64bc8edbbbd274edf065
description: To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.
products:
  - Omnistudio Document Generation
release: "264"
---
# Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Summer '22

To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.

In this procedure you add DocGen Permission Sets to the Permission Set Group for Omnistudio Designer users that you created. DocGen Designer permission set allows you to design document templates and generate documents.

This procedure applies if the same users are Omnistudio Designers and DocGen Designers.

For more information see, [Omnistudio Post-Installation Tasks for Summer '22](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_post_installation_tasks_for_summer22_7809.htm&type=5).

1. From Setup, enter perm in the Quick Find box, then select **Permission Set Groups**.
2. Click the API Name of the Permission Set Group you created for Omnistudio Designer users.
3. From Permission Sets section, click **Permission Sets in Group**, then click **Add Permission Set**.
4. Select **Omnistudio Admin**, **DocGen Designer** and **Docgen Designer Standard User** options and click **Add**.
5. If a **review the following license assignment** prompt appears, click **Continue**.
6. Click **Done**.