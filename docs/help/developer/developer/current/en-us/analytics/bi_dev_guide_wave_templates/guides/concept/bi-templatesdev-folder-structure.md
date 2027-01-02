---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de21160b4a39385674b21bf26d16a8ee67e460e6a4dd5aacea8b42e6fb02664b
title: Template Folder Structure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/concept/bi-templatesdev-folder-structure.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-folder-structure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba37e6eb5254d865aa5a88dfd66a6ad9bba3ff7b06d0eccb6ebf93afb1a10f41
products:
  - CRM Analytics
---

# Template Folder Structure

Decompressing the exported template file exposes the following folder structure.

- ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`<TemplateName>`

  (top directory)

  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`template-info.json`

    Don’t change the name of this file; processing depends on it.

  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`variables.json`
  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`ui.json`
  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`template-to-app-rules.json`

    We recommend this naming convention as the best way to manage your rules files.

  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`app-to-template-rules.json`

    We recommend this naming convention as the best way to manage your rules files.

  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`releaseNotes.html`
  - ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`dashboards`

    Subdirectory containing one or more dashboard JSON files corresponding to each dashboard in the source app. If the source app has no dashboards, this subdirectory doesn’t exist.

  - ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`lenses`

    Subdirectory containing one or more lens JSON files corresponding to each lens in the source app. If the source app has no lenses, this subdirectory doesn’t exist.

  - ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`dataflows`

    Subdirectory containing the dataflow JSON files corresponding to each dataflow in the source app. If the source app has no dataflows, this subdirectory doesn’t exist.

  - ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`recipes`

    Subdirectory containing the recipe JSON files corresponding to each recipe in the source app. If the source app has no recipes, this subdirectory doesn’t exist.

  - ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`external_files`

    Subdirectory containing one or more CSV dataset and related JSON files, such as schema and user XMD files, corresponding to each dataset in the source app. If the source app has no CSV datasets, this subdirectory doesn’t exist.

  - ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`dataset_files`

    Subdirectory containing [User XMD](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_xmd.meta/bi_dev_guide_xmd/bi_xmd_intro.htm) files for SFDC datasets. If the source app has no SFDC datasets with User XMD defined, this subdirectory doesn’t exist.

  - ![This image depics a folder icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_folder_icon2.png)`images`

    Subdirectory containing one or more image files. If the source app has no images, this subdirectory doesn’t exist.

  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`folder.json`
  - ![This image depics a file icon.](https://developer.salesforce.com/media/bi_dev_guide_wave_templates/bi_templatesdev_file_icon2.png)`auto-install.json`

    Optional file to create the app with an auto-install request. You must create this file, It is not generated at template creation. The template must be installed as a managed package for app creation.
