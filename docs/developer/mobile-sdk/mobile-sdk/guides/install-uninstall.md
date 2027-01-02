---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54348ef1ad2358a316d4251031b05db28f9ca02a2d2530b606e9a0b252118edd
title: Uninstalling Mobile SDK npm Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/install-uninstall.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/install-uninstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7872e3900ac3a8ff04ca4c3cbbef40a8e3bc67b7bd279609f35001f0dba24236
products:
  - Mobile App
---
# Uninstalling Mobile SDK npm Packages

If you need to uninstall an npm package, use the npm script.

## Uninstall Global Installations

For global installations, run the following command from any folder:

- **On Mac OS X:**

  ```nolang
  sudo npm uninstall <PACKAGE-NAME> -g
  ```

  Use `sudo` if you lack read-write permissions on the `/usr/local/bin/` directory.

- **On Windows:**

  ```nolang
  npm uninstall <PACKAGE-NAME> -g
  ```

where \<package-name> is replaced by one of the following values:

- forcedroid
- forceios
- forcehybrid
- forcereact

## Uninstall Local Installations

For local installations, run the following command from the folder where you installed the package:

- **On Mac OS X or Windows:**

  ```nolang
  npm uninstall <PACKAGE-NAME>
  ```

where \<package-name> is replaced by one of the following values:

- forcedroid
- forceios
- forcehybrid
- forcereact
