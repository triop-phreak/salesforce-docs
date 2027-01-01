---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c66421886dd76d883be394120fc936d1b50644d220bb4735d189bf150a3faf02
title: Deploying Omnistudio Components Between Orgs or Migrating from Omnistudio for Managed Packages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_or_migrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_or_migrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44353c6bfc2ef6d1bf13db6286a7c48420a79ebfb22abeb409b799e3a2800114
description: For the managed package runtime, deployment means moving Omnistudio components from one org to another, whether you use Omnistudio for Managed Packages or Omnistudio. Migration means migrating your data from the Omnistudio for Managed Packages custom data model to the Salesforce standard data model and switching to the Salesforce standard runtime. Omnistudio migration includes migration of Omnistudio metadata only.
products:
  - Omnistudio
release: "264"
---
# Deploying Omnistudio Components Between Orgs or Migrating from Omnistudio for Managed Packages (Managed Package)

For the managed package runtime, deployment means moving Omnistudio components from one org to another, whether you use Omnistudio for Managed Packages or Omnistudio. Migration means migrating your data from the Omnistudio for Managed Packages custom data model to the Salesforce standard data model and switching to the Salesforce standard runtime. Omnistudio migration includes migration of Omnistudio metadata only.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note When you upgrade Omnistudio, you install the latest version of the managed package. Upgrading is unrelated to migration from Omnistudio for Managed Packages to Omnistudio.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d111013e42">To Do This</th>
        <th class="slds-cell-wrap" scope="col" id="d111013e45">Go Here</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="To Do This" headers="d111013e42">
          <p>Move Omnistudio components from a sandbox or dev org to another such as a production org</p>
          <p>Sometimes called <dfn>devops</dfn> or <dfn>continuous integration, continuous
              delivery/deployment</dfn>
          </p>
        </td>
        <td class="slds-cell-wrap" data-label="Go Here" headers="d111013e45">Deploying
          Omnistudio Components Between Orgs</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="To Do This" headers="d111013e42">Use Omnistudio with the standard data model and the Salesforce standard
          runtime, by migrating from Omnistudio for Managed Packages to Omnistudio.</td>
        <td class="slds-cell-wrap" data-label="Go Here" headers="d111013e45">


          <div>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Migration includes Omnistudio metadata only. If you migrated and you have data from
                  other clouds or calculation matrices, you must separately migrate those components along with
                  Omnistudio metadata. Angular Omniscripts must be rebuilt as Lightning web components.</div>
              </div>
            </div>
          </div>
        </td>
      </tr>
    </tbody></table>

- **[Deployment of Omnistudio for Managed Packages Components Between Orgs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy.htm&release=264.0.0&type=5)**  
    For the managed package runtime, for your projects that use Omnistudio for Managed Packages, move the components and metadata from one org to another by using the Build Tool (formerly known as Vlocity Build Tool or VBT) or IDX Workbench. For simple use cases, you can move objects between orgs by exporting and importing data packs.
- **[Data Deployment with the Omnistudio Build Tool (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_data_deployment_with_build_tool.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Omnistudio Build Tool (formerly Vlocity Build Tool or VBT) is a Node.js command-line automation tool that packages and deploys Salesforce data packs in a source-control-friendly format. The tool creates a YAML (YAML Ain’t Markup Language) manifest that describes a deployment project. The Build Tool enables continuous integration of Omnistudio metadata to source control.
- **[IDX Workbench Desktop Application (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_desktop_application.htm&release=264.0.0&type=5)**  
    For the managed package runtime, IDX Workbench is a desktop application that you use to deploy Omnistudio data packs and Salesforce metadata. Its user interface is built on top of the Omnistudio Build Tool. The application is available for Mac and Linux.
- **[Data Deployment with Data Packs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_data_deployment_with_datapacks.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a data pack is a collection of components and related functionality that are packaged for deployment between orgs. For example, you can use data packs to deploy functionality from a sandbox environment to a production environment.