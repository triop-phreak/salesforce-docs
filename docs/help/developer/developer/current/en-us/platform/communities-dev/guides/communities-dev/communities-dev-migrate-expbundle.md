---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30f5f0258960c94fb50329bf7493bf42764254df9320b88667bd2f3db3130764
title: ExperienceBundle for Experience Builder Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-migrate-expbundle.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-migrate-expbundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c228dac4da8f6b5d7ea47ed1bcb461509e51e26a71c8623ca700abfa6770ce7f
products:
  - Experiences
---

# ExperienceBundle for Experience Builder Sites

The ExperienceBundle metadata type provides text-based representations of the different settings and components, such as pages, branding sets, and themes, that make up an Experience Builder site. Whether it’s for your own org or you’re a consulting partner or ISV, you can quickly update and deploy sites programmatically using your preferred development tools, including Salesforce Extensions for VS Code, Salesforce CLI, or your favorite IDE or text editor.

Before the Summer ’19 release (API version 45.0 and earlier), the Network, CustomSite, and SiteDotCom metadata types combined to define an Experience Builder site. However, retrieving the SiteDotCom type produces a binary .site file that isn’t human readable. By retrieving the ExperienceBundle type instead of SiteDotCom, you can extract and edit granular site metadata in a human-readable format, contained in a three-level folder structure.

## Limitations

-   Managed packages aren’t supported.

## ExperienceBundle Structure

When you retrieve ExperienceBundle, the data is stored in a three-level folder structure.

The experiences folder contains a folder for each Experience Builder site in your org. Each _site_name_ folder—customer_service in this example—contains subfolders that define the site and represent the different elements that you access in Experience Builder. Each subfolder has .json files that contain the properties that you can edit on your local machine or scratch org and then deploy.

![ExperienceBundle folders](https://developer.salesforce.com/media/communities-dev/migrate_experiencebundle_structure.png)

Let’s take a closer look at the files that define each Experience Builder site.

|Folder|Contents|
|------|--------|
|brandingSets|_branding_set_name_.json defines the site’s branding set properties.|
|config|<ul><li>_site_name_.json defines some site settings, such as public access and progressive rendering.</li><li>languages.json defines supported languages.</li><li>loginAppPage.json and mainAppPage.json are single-page applications (SPA). loginAppPage.json is used for site pages that require a login, and mainAppPage is used for all other pages.
 An SPA is a web app that loads a single HTML page. Unlike a traditional website, which comprises several pages that the user navigates between, an SPA consists of multiple views that update the page dynamically as the user interacts with it.</li></ul>|
|routes|Contains one file per page, named _page_name_.json, which defines the URL and other route-related information.|
|themes|Contains one file per theme, named _theme_name_.json, which defines the theme.|
|variations|Contains one file per variation, named _experienceVariation_name_.json. You can use an experience variation to change the default behavior of an Experience Builder site based on the audience, such as branding, page variations, component visibility, or component attributes.|
|views|Contains one file per view, named _view_name_.json. Each file defines an SPA view, which is equivalent to a page to the end user. A view consists of regions that contain other regions or components in the rendered page.|

**tip:** Before you update the .json files of an Experience Builder site, we recommend making a copy of the site’s folder as a backup.

For a complete definition of ExperienceBundle and the files it includes, see the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_experiencebundle.htm).

## Enable the ExperienceBundle Metadata Type

After you enable ExperienceBundle for Aura sites, Metadata API calls (`retrieve` and `deploy`) and Salesforce DX operations (`pull`, `push`, and `status`) use the ExperienceBundle type instead of SiteDotCom.

If you use change sets to deploy your site, the list of dependencies includes two items of type Site.com—_MySiteName_ and _MySiteName_1. _MySiteName_1 now represents ExperienceBundle instead of SiteDotCom.

**note:** You don’t need to enable the ExperienceBundle metadata type for LWR sites. LWR sites use ExperienceBundle by default.

1.  From Setup, enter `Digital Experiences` in the Quick Find box, and then select **Settings**.
2.  Select **Enable ExperienceBundle Metadata API**.
3.  Save your changes.

Alternatively, you can enable this feature when creating a scratch org using a scratch org definition file. (See the [Metadata Coverage report](https://developer.salesforce.com/docs/metadata-coverage/47).)

```nolang
{
    "orgName": "Sample Org",
    "edition": "developer",
    "features": [
        "COMMUNITIES"
    ],
    "settings": {
        "experienceBundleSettings": {
            "enableExperienceBundleMetadata": true
        },
        "communitiesSettings": {
            "enableNetworksEnabled": true
        }
    }
}
```

## Retrieve and Deploy ExperienceBundle Using Metadata API

In Metadata API, a manifest file defines the components that you’re trying to retrieve. This example shows a `package.xml` manifest file for retrieving an Experience Builder site using ExperienceBundle instead of SiteDotCom.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CustomSite</name>
    </types>
    <types>
        <members>*</members>
        <name>ExperienceBundle</name>
    </types>
    <types>
        <members>*</members>
        <name>Network</name>
    </types>
    <version>46.0</version>
</Package>
```

After you retrieve the .zip file, unzip it to access and edit the files.

![Zip file contents](https://developer.salesforce.com/media/communities-dev/migrate_experiencebundle_files.png)

See [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

## Retrieve and Deploy ExperienceBundle with Salesforce DX

Salesforce Developer Experience (DX) is a set of tools that streamlines the entire development lifecycle. It improves team development and collaboration, facilitates automated testing and continuous integration, and makes the release cycle more efficient and agile.

If you’ve set up your Salesforce DX environment, you can quickly:

-   Retrieve all the Experience Builder sites in your org using `sf project retrieve start`
-   Deploy updates using `sf project deploy start`
-   Check for conflicts or changes on the server using `sf project deploy preview` or` sf project retrieve preview`
-   Retrieve a list of available templates using `sf community list template`
-   Create a site using `sf community create`
-   Publish an Experience Builder site using `sf community publish`

If you’re not familiar with Salesforce DX, check out these great resources.

-   [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/)
-   [Quick Start: Salesforce DX](https://trailhead.salesforce.com/content/learn/projects/quick-start-salesforce-dx?trail_id=sfdx_get_started) (Trailhead)
-   [Build Apps Together with Package Development](https://trailhead.salesforce.com/en/content/learn/trails/sfdx_get_started) (Trailhead)
-   [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_unified.htm)

**See Also**  


-   [*Blog Post:* ExperienceBundle & Salesforce DX: A Developer’s Dream for Coding Lightning Communities](https://developer.salesforce.com/blogs/2020/02/experiencebundle-salesforce-dx-a-developers-dream-for-coding-lighting-communities.html)
-   [*Metadata API Developer Guide*: ExperienceBundle](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_experiencebundle.htm)
-   [*Salesforce CLI Command Reference*: community Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_community.htm)

