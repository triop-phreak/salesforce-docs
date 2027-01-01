---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 713ada836a255cb181eaf89c22bf93465aee5e9c5f1b853b94773ec1dc8d92c8
title: Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_add_docgen_perm_sets_omnistudio_designer_perm_set_group_os_doc_gen_spring22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_docgen_perm_sets_omnistudio_designer_perm_set_group_os_doc_gen_spring22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6991e4723f982bb53534afa3a35bd3829e789327714b6b38c04032040ccdf7cd
description: To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.
products:
  - Omnistudio Document Generation
release: "264"
---
# Add DocGen Permission Sets to the Omnistudio Designer Permission Set Group for Omnistudio Document Generation Spring '22

To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.

In this procedure you add DocGen Permission Sets to the Permission Set Group for Omnistudio Designer users that you created. For more information see [Omnistudio Post-Installation Tasks for Spring '22](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_post_installation_tasks_for_spring22_7838.htm&type=5). DocGen Designer permission set allows you to design document templates and generate documents.

This procedure applies if the same users are Omnistudio Designers and DocGen Designers.

1. From Setup, enter perm in the Quick Find box, then select **Permission Set Groups**.
2. Click the API Name of the Permission Set Group you created for Omnistudio Designer users.
3. From Permission Sets section, click **Permission Sets in Group**, then click **Add Permission Set**.
4. Select **Omnistudio Admin**, **DocGen Designer** and **Docgen Designer Standard User** options and click **Add**.
5. If a **review the following license assignment** prompt appears, click **Continue**.
6. Click **Done**.