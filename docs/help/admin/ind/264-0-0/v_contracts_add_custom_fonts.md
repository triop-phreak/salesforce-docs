---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c1399b59e34af797964e540ce26e974a2f6e9974253ac1abfb7261ea23110f7
title: Add Custom Fonts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_add_custom_fonts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_custom_fonts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3704e1e0d5d94a7a385e014c1eeb7ab25acb60e3ffc0bb668f52c1e3372fd372
description: When you have custom fonts created by your company, you must complete setup tasks to install them before you can use them.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Add Custom Fonts

When you have custom fonts created by your company, you must complete setup tasks to install them before you can use them.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

You must own the licensing for these fonts.

1. Create a **fonts.json** file with a structure for the **fontList** element and **matchPattern** element.
2. Set up the **fontList** element.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    You must download a third-party command-line tool, **WebFontCreator** to complete this setup task. Go to [the self-serving substitute fonts page](https://www.pdftron.com/documentation/web/faq/self-serve-substitute-fonts/) on the PDFTron web site. In the "Customizing the font set" section, click the link for the appropriate version of the webfont creation tool (Linux, Mac, or Windows).
3. Set up the **matchPattern** element.
4. Create a Zip file of the fonts folder and upload it to your org as a static resource.
5. Run the post-install script to add the font to the main font file.
6. Verify that your custom font was installed.

- **[Create the Fonts.json File](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_the_fonts_json_file.htm&release=264.0.0&type=5)**  
    You create the **fonts.json** file with a text editor using standard JSON format.
- **[Set Up the fontList Element](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_fontlist_element.htm&release=264.0.0&type=5)**  
    You must add a list of keys for the fontList element.
- **[Set Up the matchPatterns Element](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_matchpatterns_element.htm&release=264.0.0&type=5)**  
    You must add a list of keys for the matchPatterns element.
- **[Create a Zip File and Upload as a Static Resource](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_zip_file_and_upload_as_a_static_resource.htm&release=264.0.0&type=5)**  
    You must create a Zip file and upload it to your org as a static resource. Split your static resource into files that are 5MB or smaller.
- **[Run the Post-Install Script](https://help.salesforce.com/s/articleView?id=ind.v_contracts_run_the_post_install_script.htm&release=264.0.0&type=5)**  
    When you run the following script, your custom font is added to the main font file.
- **[Verify Your Custom Font Installation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_your_custom_font_installation.htm&release=264.0.0&type=5)**  
    After you set up your custom font, you can verify that the font is now in the fonts library.