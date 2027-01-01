---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79376cd9a1e5218eb852b62e6f336a4134574b0d1131d1eaa7c95961140551ee
title: Set up Objects for Clean Energy Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_objects_for_clean_energy_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_objects_for_clean_energy_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93e458329e7494d4d4fc11cb297c71a8c441e2b48fcc0627899d7b259934ebce
description: Clean Energy Programs app uses a data model object framework.
products:
  - Energy and Utilities
release: "264"
---
# Set up Objects for Clean Energy Programs

Clean Energy Programs app uses a data model object framework.

To use the Clean Energy Programs framework, set up the data model objects in the following order:

- ApplicationFormTemplate
- Program
- Product
- BenefitType
- ProgramProduct
- Benefit

You can then create child objects from the Related tab of the parent objects. For example, from the Related tab of a Program object, you can create a new ProgramProduct object.

You can also set images that display in the Offers and Rebates page for each program and product that your company offers.

1. To add objects to the layout of the Related tab, follow these steps:
    1. In Setup, click the **Object Manager** tab.
    2. Search for the object that you want to add fields to. For example, search for **Program**.
    3. Click Page Layouts, then click the layout in the list. For example, click **Program Layout**.
    4. In the layout, click **Related Lists**.
    5. Drag an object from the list and drop it in the Related Lists section. For example, drag and drop Program Products.
        
        For Program and Product objects, you can drag and drop Notes & Attachments, which is used to upload images.
    6. To edit the fields in the objects in the Related tab, click the Related List Properties of an object, then add fields from the Available Fields column to the Selected Fields column.
        
        ![The Related List Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/ene_programs_rellistprop.png)
    7. Save your changes.
2. To upload images for Program and Product objects, follow these steps:
    1. Add the Notes & Attachments object to the layout of the Related tab of the Program and Product object.
    2. From the App Launcher, click **Programs**.
    3. Click a program for which you want to set an image.
    4. Click the Related tab.
    5. In Notes & Attachments, click **Upload Files**.
    6. Select an image from your system, then click **Open**.
    7. To preview the image, click the uploaded file.
    8. Click **Share**.
    9. To allow customers to view this image, under Who Can Access, set Customer Access to On, then save your changes.