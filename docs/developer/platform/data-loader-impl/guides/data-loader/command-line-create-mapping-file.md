---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f0bcffd6e025066d84a54be525ba2c206bbe41a2e83cb7ddc3163b2c4803f5f
title: "Step Three: Create the Field Mapping File"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/command-line-create-mapping-file.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/command-line-create-mapping-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7348b086a3b8670d697d5ac9be9b78a6eb48e9b159ae76f48b112dfdfedbb9f8
products:
  - Salesforce Platform
---

# Step Three: Create the Field Mapping File

In this step, you create a mapping file with an .sdl file extension. In each line of the mapping file, pair a data source with its destination.

**note:** The Data Loader command-line interface is supported for Windows only.

-   Copy the following to a text file and save it with a name of accountInsertMap.sdl. This code is a data insert, so the data source is on the left of the equals sign and the destination field is on the right.

    
    ```xml
    #Mapping values
                  #Thu May 26 16:19:33 GMT 2011
                  Name=Name
                  NumberOfEmployees=NumberOfEmployees
                  Industry=Industry
                
    ```

    For complex mappings, you can use the Data Loader user interface to map source and destination fields and then save those mappings to an .sdl file. It’s done on the Mapping dialog box by clicking **Save Mapping**.


**See Also**  


-   [Data Loader Command Line Introduction](https://developer.salesforce.com/docs/platform/data-loader-impl/guide/command-line-intro.md)
-   [Step Four: Create the Configuration File](https://developer.salesforce.com/docs/platform/data-loader-impl/guide/command-line-create-config-file.md)

