---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caec9b44524ce3723aebc54e205b704f2f45a25bbbde6ef119e41e6c9fef26dc
title: Actions Available for a Section in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_actions_available_for_a_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_actions_available_for_a_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23e79e5fb2786467aea6f0a986defed80ab08d66a9672157d8e31cec46585ca4
description: The permissible actions for a section depend on whether the section is locked or not. Contract authors, internal reviewers, and external reviewers can’t edit or delete sections that template designers lock.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Actions Available for a Section in Salesforce Contracts

The permissible actions for a section depend on whether the section is locked or not. Contract authors, internal reviewers, and external reviewers can’t edit or delete sections that template designers lock.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67509e40">Section State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67509e43">Supported Actions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67509e46">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section State" class="slds-cell-wrap" style="vertical-align:top;" headers="d67509e40 ">Unlocked</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d67509e43 "><a name="sf_contracts_actions_available_for_a_section__ul_ilx_1zk_ncc"><!-- --></a>
              <ul id="sf_contracts_actions_available_for_a_section__ul_ilx_1zk_ncc">
                <li>
                  <p>Delete</p>
                </li>

                <li>
                  <p>Edit Properties</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67509e46 "><a name="sf_contracts_actions_available_for_a_section__ul_jlx_1zk_ncc"><!-- --></a>
              <ul id="sf_contracts_actions_available_for_a_section__ul_jlx_1zk_ncc">
                <li>
                  <p>To delete a section.</p>
                </li>

                <li>
                  <p>To lock a section within contract documents and document
                    templates to prevent unauthorized edits</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section State" class="slds-cell-wrap" style="vertical-align:top;" headers="d67509e40 ">Locked</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d67509e43 "><a name="sf_contracts_actions_available_for_a_section__ul_klx_1zk_ncc"><!-- --></a>
              <ul id="sf_contracts_actions_available_for_a_section__ul_klx_1zk_ncc">
                <li>
                  <p>Edit</p>
                </li>

                <li>
                  <p>Delete</p>
                </li>

                <li>
                  <p>Edit Properties</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d67509e46 "><a name="sf_contracts_actions_available_for_a_section__ul_llx_1zk_ncc"><!-- --></a>
              <ul id="sf_contracts_actions_available_for_a_section__ul_llx_1zk_ncc">
                <li>
                  <p>To unlock a section.</p>
                </li>

                <li>
                  <p>To delete a section.</p>
                </li>

                <li>
                  <p>To unlock a section within contract documents and
                    document templates to modify the section content.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>