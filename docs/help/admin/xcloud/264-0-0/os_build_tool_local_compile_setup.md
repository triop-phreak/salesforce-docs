---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d160aa721c9e52cfa50d8cdc92033d6120a3f5dbd86d3410d3b96aba5e079ef8
title: Set Up a Local Compile (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_local_compile_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_local_compile_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cd7f8e23f8bd3e21535ce70218603d86608ab74892437508510c29a898864a4
description: For the managed package runtime, to set up a local compile, add credentials and a compiler version if needed.
products:
  - Omnistudio
release: "264"
---
# Set Up a Local Compile (Managed Package)

For the managed package runtime, to set up a local compile, add credentials and a compiler version if needed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. To set up the local compile, request a Username and Password for the private NPM repository. If you have previously used OmniOut, use the same credentials.
    
    If you don’t have credentials, request an NPM repository access key from your customer representative by filing a support case with the subject: Request for Access Key to Vlocity's Private NPM Repository at https://repo.vlocity.com/repository/vlocity-public/ for using OmniOut / IDX CLI.
2. To add the credentials to the .npmrc file in the user's home directory, run this command:
    
    ```
    npm config set @omnistudio:registry https://repo.vlocity.com/repository/vlocity-public/
    npm config set _auth <In Nexus - Use the following for a base64 representation of "user:password"> 
    ```
    
    The file looks like this:
    
    ```
    @omnistudio:registry=https://repo.vlocity.com/repository/vlocity-public/
    //repo.vlocity.com/repository/vlocity-public/:username=USERNAME
    //repo.vlocity.com/repository/vlocity-public/:_password="PASSWORD"
    ```
    
    The other namespaces for the compiler are @vlocity-ins and @vlocity-cme.
    
    If set up correctly, this command should work:
    
    ```
    npm install @omnistudio/omniscript-lwc-compiler
    ```
    
    You can also add this line to your job file:
    
    ```
    npmAuthKey: KEY
    lwcCompilerVersion: '900.469'
    ```
    
    If you don’t set lwcCompilerVersion, the latest compiler version is used. To force the compiler version, use the package version in Salesforce (for example, 900.469).