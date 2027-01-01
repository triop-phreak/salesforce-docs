---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5001ece3c28f79396c0a5e419c336a7366d4d298fbfbb5300117ae89442351c
title: Configure the Visualforce Barcode Scanner Page for Point-of-Entry Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_configure_barcode_scanner_hv.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_configure_barcode_scanner_hv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eed145dfb44cabb1f29b67cf98118ae3a08920453f8485ab732f0b78fea18aa
description: Safety Cloud comes with a Visualforce page that you can use to scan SMART Health Card QR codes. You can load the Visualforce page on any browser. After it’s scanned, the QR code’s payload is extracted and verified by the Safety Cloud health card verification service.
products:
  - Salesforce Platform
release: "264"
---
# Configure the Visualforce Barcode Scanner Page for Point-of-Entry Verification

Safety Cloud comes with a Visualforce page that you can use to scan SMART Health Card QR codes. You can load the Visualforce page on any browser. After it’s scanned, the QR code’s payload is extracted and verified by the Safety Cloud health card verification service.

The Visualforce Barcode Scanner feature requires the Safety Cloud Health Card Self-Register permission set.

To configure the Visualforce page to scan SMART Health Card QR Codes, complete these steps.

1. From Setup, in the Quick find box, enter Digital Experiences, and then select All Sites.
2. From the All Sites page, click **New**.
3. Scroll to the **Salesforce Tabs + Visualforce** template, select it, and then click **Get Started**.
4. Enter a name for the Visualforce page, and optionally specify a URL.
    
    If you don’t specify a URL name, the system creates it for you.
    
    The URL is the site of the Visualforce Barcode Scanner page.
5. Click **Create**.
    
    It can take a few minutes to create the site. When the site creation finishes, you must configure the site.
6. To configure the page, select **Administration**.
7. Set the user authorization requirements for the page.
    1. From the left side panel of the Administration page, click **Members.**
        
        You can set authorization by profile or by permission set.
    2. Select from the available profiles or permission sets, and add them to the Selected Profiles or Selected Permission Sets window.
        
        Any users who have the profiles or permission sets that you specify on the Members page can access and use the scanner site as soon as the site is activated.
    3. Save your changes.
    4. Assign Safety Cloud HealthCard Self Register PermissionSetGroup to the users who need access to the page.
8. Set the tabs to include on the Visualforce Barcode Scanner site.
    1. From the left side panel of the Administration page, click **Tabs**.
    2. From the Selected Tabs window, remove **Chatter**.
        
        Chatter is a selected tab by default, but it’s not needed for the Visualforce Barcode Scanner site.
    3. From the Available Tabs window, select **Health Card Scanner**, and add it to the Selected Tabs window.
    4. Save your changes.
9. Set the login experience and branding for the Visualforce Barcode Scanner site.
    1. From the left side panel of the Administration page, click **Login & Registration**.
    2. Click the **Allow employees to log in directly to an Experience Cloud site** checkbox.
    3. Save your changes.
10. Configure the page requirements for the Visualforce Barcode Scanner site.
    1. From the left side panel of the Administration page, click **Pages**.
    2. Set the **Home Page** to Visualforce Page.
        
        1. Using the Lookup feature for the Home Page field, search for Health Card Scanner.
        2. Select **HealthCardScanner**.
        3. Save your changes.
    3. Use the look-up feature to **Use your own static resource** .
11. Activate the Visualforce Barcode Scanner site.
    1. From the left side panel of the Administration page, click **Settings**.
    2. Click **Activate Site**, and click **OK** to the information message.

Users who have access to the Visualforce Barcode Scanner site can go to the App launcher and select the Scanner app. The Visualforce Barcode Scanner site opens on the user’s device, and they can use it to scan SMART Health Card QR codes from cardholders.

#### See Also

- [Point-of-Entry Health Verification](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_point_of_entry_hv.htm&release=264.0.0&type=5 "SMART Health Card holders can scan their SMART Health Card for point-of-entry health verification. Safety Cloud provides an out-of-the-box Visualforce barcode scanner page that can be installed on any browser.")
- [Enable the Known Issuers Directory](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_setup_known_issuers.htm&release=264.0.0&type=5 "As an admin, you can enable the Known Issuer Directories Setup feature to import an up-to-date list of known SMART Health Card issuers. The data from the Known Issuers directory helps Safety Cloud determine whether the SMART Health Card shared by a card holder is valid and credible.")