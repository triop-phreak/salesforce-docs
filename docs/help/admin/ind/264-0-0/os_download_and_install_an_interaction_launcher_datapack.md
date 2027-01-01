---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80b342f683d22c05983b685161c5e116c674a8f35284b69cb31949134e32512b
title: Download and Install an Interaction Launcher DataPack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_download_and_install_an_interaction_launcher_datapack.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_download_and_install_an_interaction_launcher_datapack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d70393ef67f064a2941128d10b305d237907cfe8ec0ee26154e46a82fba693a
description: Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Download and Install an Interaction Launcher DataPack

Download the VlocityInteractionLauncherSample DataPack, which contains DataRaptors, the Vlocity Interaction Launcher, and Vlocity Actions. After installing, clone a component to easily configure your Interaction Launcher. For example, instead of creating a new VerifyAction Vlocity Action without any settings configured, clone one from the datapack and edit the settings as needed.

1. From Setup, in the **Quick Find** box, enter Static Resources.
2. Click the static resource from the available list.
    - For Vlocity Insurance, click VlocityInteractionLauncherSample.
    - For ​Salesforce Industries Communications, Media, and Energy, click CustomerInteractionLauncherSample.
3. Click **View File**.
4. Copy all page content and paste it into a [JSON viewer](http://jsoneditoronline.org/).
5. After previewing the code, click **Save** and select **Save to disk**.
6. After the file is saved, go to the Vlocity DataPacks tab and click **Installed**.
7. Click **Import From** and select **From File**.
8. Select the JSON file you saved and import the file in the Select File modal window. Alternatively, you can drag and drop the DataPack JSON file onto the Select File modal window.
9. To activate the imported components, click Select All in the Select Items to Import modal window, then click Next.
10. Review your selections in the Review Items to Import window, then click Next.
11. Activate your DataPack by clicking Activate Now. When prompted, click Next.
    
    When activation completes, the following message is displayed.