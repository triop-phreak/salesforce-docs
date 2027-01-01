---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e31743495962f43c5def90c3e076a5bc7647a9083116b813ca4565d52dd9b8a
title: Import and Export Geolocations in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_importing_and_exporting_geolocations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_importing_and_exporting_geolocations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69a5a05fb238d47d5d597bf06ef298c6a5262452c0a833264290b6696fd1216e
description: B2C Commerce imports store geolocation data when you import a .zip file from external sources.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import and Export Geolocations in B2C Commerce

B2C Commerce imports store geolocation data when you import a .zip file from external sources.

You can also manually import and export just geolocation data in Business Manager. However, you can't import or export IP lookup geolocation data.

1. To export geolocation data:
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **Site Import & Export**.
    2. Under Export, expand the Global Data data unit and select Geolocations.
    3. Specify an archive name and click Export.
    4. To schedule exports, click **Schedule Backups**.
2. To import only geolocation data:
    1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site Development** | **Import & Export**.
    2. Upload your XML geolocation file.
    3. Under Geolcations, click **Import**.
    4. Select your geolocation file and click **Next**. A validation is run.
    5. When the validation completes, click **Import**. The import process displays.
    6. Click **Refresh** until the process completes.