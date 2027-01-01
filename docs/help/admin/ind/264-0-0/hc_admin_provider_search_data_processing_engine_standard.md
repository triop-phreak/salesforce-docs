---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 346408395e3122018e4cc0719e2ada94ea3891a93767926c49fa5263d7fc68ea
title: Learn About the Standard Provider Search DPE Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_search_data_processing_engine_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_data_processing_engine_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13e79c324ada120a53b1e8fc36d675e8116f7d56c5a40a6296f98279a59766f4
description: A provider’s data is spread out across multiple objects, such as Healthcare Provider, Healthcare Practitioner Facility, and Healthcare Provider Taxonomy. The standard Provider Search Data Processing Engine (DPE) definition uses data from these objects to create and update searchable object records that correspond to each provider. Because of the DPE definition, when your users search for a provider, search results show a single record with the provider’s name, location, specialties, and other details derived from multiple objects and fields.
products:
  - Health
release: "264"
---
# Learn About the Standard Provider Search DPE Definition

A provider’s data is spread out across multiple objects, such as Healthcare Provider, Healthcare Practitioner Facility, and Healthcare Provider Taxonomy. The standard Provider Search Data Processing Engine (DPE) definition uses data from these objects to create and update searchable object records that correspond to each provider. Because of the DPE definition, when your users search for a provider, search results show a single record with the provider’s name, location, specialties, and other details derived from multiple objects and fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

The standard Provider Search DPE definition:

- Filters valid data.
- Joins facilities and practitioners with related data.
- Finds the hierarchy paths for specialties, education levels, and other data, and filters data by partition.
- Groups facilities and healthcare practitioner facilities to check for duplicate records.
- Writes data to searchable object records and sync logs.

To establish a hierarchy path, formula nodes assign unique IDs to combinations of values, for example to a practitioner and a specialty. If a practitioner has multiple specialties, a formula node concatenates the values so they can be written back to a single field in the Care Provider Searchable Field record. After processing is complete, separate formula nodes clear the unique IDs and the delimiters that were used to organize the data.

The name of each DPE definition node indicates the type of data it processes or the action it performs. Many node names also specify a step number in the overall data transformation process.

 
| Node Name Prefix | Description |
| --- | --- |
| Facility Step | Processes facility data |
| Practitioner Step | Processes practitioner data |
| Combined Data Step | Processes facility and practitioner data that’s been combined. After data is combined, formula nodes perform operations on the combined data. |
| Shared Node | Processes data for both facilities and practitioners. |
| Sync Log Step | Processes sync log data |
| Upsert | Upserts records in Salesforce with the transformed data |

If you customize a node, make sure you edit related nodes that process the same type of data. For example, to build a DPE definition that generates searchable data only for healthcare facilities, not healthcare practitioners, remove Practitioner Step nodes from each data source node. Also remove the practitioner fields from Combined Data Step nodes, Shared nodes, Sync Log Step nodes, and Upsert nodes in each processing path.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d169199e167">Data Source</th>
        <th class="slds-cell-wrap" scope="col" id="d169199e170">Processing Performed</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Accounts</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Create and update care provider searchable field records using data processed by
          other nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Board Certifications</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">
          <p>Separate sets of nodes process: </p>
          <ul>
            <li>Facility data for the Accounts data source nodes.</li>

            <li>Practitioner data for the Accounts data source nodes.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Business Licenses</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Board Certifications and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Care Provider Facility Specialties</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">
          <p>Separate sets of nodes process: </p>
          <ul>
            <li>Facility data for the Board Certifications and Accounts data source nodes.</li>

            <li>Practitioner data for the Board Certifications and Accounts data source nodes.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Care Provider Searchable Field </td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">
          <p>Separate sets of nodes process: </p>
          <ul>
            <li>Facility data for the Care Provider Facility Specialties, Board Certifications, and
              Accounts data source nodes.</li>

            <li>Practitioner data for the Care Provider Facility Specialties, Board Certifications,
              and Accounts data source nodes.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Code Sets</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Board Certifications and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Content Documents</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Board Certifications and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Facility Networks</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">
          <p>Separate sets of nodes process: </p>
          <ul>
            <li>Accepts New Patient data for the Board Certifications and Accounts data source
              nodes.</li>

            <li>Active Plan Type data for the Board Certifications and Accounts data source
              nodes.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Practitioner Facilities</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">
          <p>Separate sets of nodes: </p>
          <ul>
            <li>Process practitioner data for the Care Provider Searchable Fields, Care Provider
              Facility Specialties, Board Certifications, and Accounts data source nodes.</li>

            <li>Create and update Provider Search sync log records.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Providers</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">
          <p>Separate sets of nodes process: </p>
          <ul>
            <li>Facility data for the Care Provider Searchable Fields, Care Provider Facility
              Specialties, Board Certifications, and Accounts data source nodes.</li>

            <li>Practitioner data for the Healthcare Practitioner Facilities, Care Provider
              Searchable Fields, Care Provider Facility Specialties, Board Certifications, and
              Accounts data source nodes.</li>

            <li>Sync log data for facilities for the Healthcare Practitioner Facilities data source
              node.</li>

            <li>Sync log data for practitioners for the Healthcare Practitioner Facilities data
              source node.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Provider NPIs</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Care Provider Searchable Fields, Care Provider Facility
          Specialties, Board Certifications, and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Provider Services</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Code Sets, Board Certifications, and Accounts data source
          nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Provider Taxonomies</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Healthcare Practitioner Facilities, Care Provider Facility
          Specialties, Board Certification, and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Provider Treated Conditions </td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Board Certification and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Healthcare Service Details</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Code Sets, Board Certification, and Accounts data source
          nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Person Education</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Board Certification and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Person Languages</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Board Certification and Accounts data source nodes.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Data Source" headers="d169199e167">Provider Search Sync Logs</td>
        <td class="slds-cell-wrap" data-label="Processing Performed" headers="d169199e170">Process data for the Healthcare Practitioner Facilities data source node.</td>
      </tr>
    </tbody></table>