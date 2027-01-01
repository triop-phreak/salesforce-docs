---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd2ea70f34b2b55bc416e69bae0e5fe5974dc408108fbbb1a91e8dc88e420481
title: Add a DocGen Permission Set to the Omnistudio Non-Designer Permission Set Group for Omnistudio Document Generation Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_add_docgen_permset_omnistudio_non_designer_permsetgroup_summer22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_docgen_permset_omnistudio_non_designer_permsetgroup_summer22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c509f2dc1be9d7fc2a7e6040aeda520b9dadb11d56f041b42c785195a4a05727
description: To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.
products:
  - Omnistudio Document Generation
release: "264"
---
# Add a DocGen Permission Set to the Omnistudio Non-Designer Permission Set Group for Omnistudio Document Generation Summer '22

To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users.

In the Omnistudio post-installation instructions, you created a Permission Set Group for Omnistudio Non-Designer users. In this procedure you add a DocGen Permission Set to that Permission Set Group. DocGen Runtime User permission set allows you to generate documents.

This procedure applies if the same users are Omnistudio Non-Designers and DocGen Non-Designers. For more information see [Omnistudio Post-Installation Tasks for Summer '22](https://help.salesforce.com/s/articleview?id=xcloud.os_omnistudio_post_installation_tasks_for_summer22_7809.htm&type=5).

1. From Setup, enter perm in the Quick Find box, then select **Permission Set Groups**.
2. Click the API Name of the Permission Set Group you created for Omnistudio Non-Designer users.
3. Click **Permission Sets in Group**, then click **Add Permission Set**.
4. Check the box for **DocGen Runtime User** , **Omnistudio User** and click **Add**.
5. If a **review the following license assignment** prompt appears, click **Continue**.
6. Click **Done**.