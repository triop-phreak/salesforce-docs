---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b533636bab619054a8e15ccae8b9b4caf0f014ad417833b59d73d93105e8f5b
title: Common Errors and Resolutions in Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_common_errors_and_resolutions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_common_errors_and_resolutions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e8e8f8455a18244684c78e83b6476d426d68f47a17489159411847df5bbeb4c
description: Find out why some errors occur and how to resolve them
products:
  - Omnistudio
release: "264"
---
# Common Errors and Resolutions in Omnistudio

Find out why some errors occur and how to resolve them

Error messages indicate that something is blocking the successful creation or deployment of Omnistudio components. These tables show common errors, causes, and resolutions.

## System Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">Error Message</td>
          <td class="slds-cell-wrap">Potential Causes</td>
          <td class="slds-cell-wrap">Potential Resolutions</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">This org doesn’t have Omnistudio permissions enabled. Enable permissions before
            using this feature. </td>
          <td class="slds-cell-wrap">This error occurs when you attempt to use Omnistudio features, but the Omnistudio
            permission is not enabled at the org level. Omnistudio must be enabled before you can
            create or manage Omniscripts, Flexcards, Integration Procedures, or Data
            Mappers.</td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Log in as a System Administrator.</li>

              <li>From Setup, find and select <strong class="uicontrol">Omnistudio</strong>. </li>

              <li>Enable the Omnistudio permission for your org. </li>

            </ol>
            <p>If you don't see the option, verify that your org has Omnistudio licenses. Contact
              your Salesforce Account Executive if licenses are needed.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> After enabling Omnistudio permissions, it may take a few minutes for
                  the changes to propagate throughout your org. If you continue to see this error, try
                  logging out and logging back in. </div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">We couldn’t turn on Global Auto Number because your org contains custom records.
            Migrate your data to standard objects and records using the migration tool, and try
            again.</td>
          <td class="slds-cell-wrap">Either one or both of these Omni Interaction Configurations are enabled in your
            org: RollbackDRChanges, RollbackIPChanges. </td>
          <td class="slds-cell-wrap">Both configurations must be disabled before enabling Omni Global Auto Number. The
            best way to resolve this error is to run Omnistudio Migration Assistant. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_omnistudio.htm&amp;type=5&amp;language=en_US" target="_blank">Migrate Your Components to Omnistudio Standard Runtime
              Using the Omnistudio Migration Assistant</a> for more information.</td>
        </tr>
      </tbody></table>

## Omniscript Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">Error Message</td>
          <td class="slds-cell-wrap">Potential Causes</td>
          <td class="slds-cell-wrap">Potential Resolutions</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">You can’t update or delete an active Omniscript record. Deactivate the record and
            try again.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Attempting to delete an active Omniscript</li>

              <li>Attempting to update structural fields on an active Omniscript</li>

              <li>Attempting to change Type, SubType, or Language on an active Omniscript </li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>From App Launcher, find and select <strong class="uicontrol">Omniscripts</strong>.</li>

              <li>Locate the Omniscript you want to modify or delete. </li>

              <li>Note the current version and warn users about the upcoming deactivation. </li>

              <li>Deselect the <strong class="uicontrol">Active</strong> checkbox to deactivate the Omniscript
                and save your changes. </li>

              <li>Now you can make your desired changes or delete the Omniscript. </li>

              <li>If you made changes, you can reactivate by selecting the
                <strong class="uicontrol">Active</strong> checkbox again.
              </li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_warning.png" alt="Warning"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> Deactivating an Omniscript immediately affects all users and
                  processes currently using it. Consider creating a new version instead of modifying the
                  active one if you need to maintain service continuity.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Another active Omniscript with the same Type, Subtype, and Language exists.
            Deactivate the existing Omniscript or use a unique combination for Type, Subtype, and
            Language to activate this one.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Another Omniscript with identical Type, SubType, and Language is already
                active</li>

              <li>Creating a new version without deactivating the previous version</li>

              <li>Multiple versions created and attempting to activate more than one</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <p>Make sure you have permissions to edit Omniscript records and complete these
              tasks.</p>
            <ol>
              <li>From App Launcher, find and select <strong class="uicontrol">Omniscripts</strong>.</li>

              <li>Use filters or search for Omniscripts with matching Type and SubType.</li>

              <li>Identify the currently active Omniscript with the same Type/SubType/Language. </li>

              <li>Review both versions to determine which should remain active.</li>

              <li>Open the Omniscript you want to deactivate. </li>

              <li>Deselect the <strong class="uicontrol">Active</strong> checkbox and save your changes. </li>

              <li>Return to the new version and activate it.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_warning.png" alt="Warning"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> Before activating a new version, test it thoroughly in a preview or
                  sandbox environment. When you’re ready to deploy, deactivate the old version and
                  immediately activate the new one to minimize downtime.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">These fields are required: Type, SubType, and Language.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Type field is empty or null</li>

              <li>Subtype field is empty or null</li>

              <li>Language field isn't selected</li>

              <li>Attempting to save a new Omniscript without filling in all required fields</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <p>Make sure you have permissions to edit Omniscript records and complete these
              tasks.</p>
            <ol>
              <li>From App Launcher, find and select <strong class="uicontrol">Omniscripts</strong>.</li>

              <li>In the Omniscript properties panel, locate the Type field.</li>

              <li>Enter a descriptive Type name such as <kbd>CustomerOnboarding</kbd> or
                <kbd>ClaimSubmission</kbd>.
              </li>

              <li>Locate the SubType field and enter a specific SubType name such as
                <kbd>Residential</kbd> or <kbd>Commercial</kbd>.
              </li>

              <li>Select a Language from the dropdown.</li>

              <li>Make sure all three fields are filled and save your changes.</li>

              <li>Return to the new version and activate it.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Choose meaningful Type and SubType names that clearly indicate the
                  purpose of your Omniscript. These values become part of how you reference the
                  Omniscript in your applications and can't be easily changed after they’re
                  created.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Enter an alphanumeric value with no spaces or underscores.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Type or Subtype fields contain spaces</li>

              <li>Type or Subtype fields contain underscores</li>

              <li>Type or Subtype fields contain unsupported special characters: !@#$%^&amp;*, and
                so on</li>

              <li>Type or SubType fields contain hyphens or other punctuation</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Review your Type and SubType values.</li>

              <li>Remove any spaces - use UpperCamelCase (or PascalCase) instead. For instance,
                <kbd>CustomerOnboarding</kbd>.
              </li>

              <li>Remove any underscores and replace them with UpperCamelCase (or PascalCase).</li>

              <li>Remove any special characters.</li>

              <li>Make sure that only letters (A-Z, a-z) and numbers (0-9) are used.</li>

              <li>Save your changes.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Use PascalCase (also called UpperCamelCase) for Type and SubType
                  values. This improves readability without requiring spaces or underscores.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Enter a value within the maximum length limit of {0}.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Type value is too long.</li>

              <li>SubType value is too long.</li>

              <li>Combined Type + SubType + Language exceeds the character limit.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Review the error message to see the maximum allowed length.</li>

              <li>Shorten your Type or SubType value.</li>

              <li>Save your changes.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Use abbreviations where needed. Remove redundant words. Use a shorter
                  naming convention. </div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">The Type or Subtype field contains the restricted keyword: {0}. Use a different
            value and try again.</td>
          <td class="slds-cell-wrap">
            <p>The Type or SubType field uses a reserved keyword. Common restricted keywords
              include: in, out, exc, cb, kt, vt, v, x785f, x5f</p>
          </td>
          <td class="slds-cell-wrap">
            <p>As suggested in the error message, replace the restricted keyword with a different
              value. See Reserved Words on the <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_naming_conventions.htm&amp;type=5&amp;language=en_US" target="_blank">Omnistudio Naming Conventions</a> page for more
              information. </p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">You can’t update or delete elements in an active Omniscript. Deactivate the
            Omniscript and try again.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Attempting to add a new element to an active Omniscript.</li>

              <li>Attempting to modify an existing element on an active Omniscript.</li>

              <li>Attempting to delete an element from an active Omniscript.</li>

              <li>The Omniscript is active and in use.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <p>Make sure you have permissions to edit Omniscript records and complete these
              tasks.</p>
            <ol>
              <li>Verify if the Omniscript is currently active.</li>

              <li>Consider creating a new version instead of modifying the active one.</li>

              <li>To create new version: Click <strong class="uicontrol">Clone</strong> on the Omniscript.</li>

              <li>To modify existing: Deactivate by deselecting the <strong class="uicontrol">Active</strong>
                checkbox and save your changes. </li>

              <li>Now you can add, update, or delete elements. </li>

              <li>Test your changes.</li>

              <li>Activate the Omniscript when ready for use.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_warning.png" alt="Warning"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> It is recommended that you create a new version for significant
                  changes rather than deactivating and modifying the active version. This allows you to
                  test thoroughly before deploying and provides an easy rollback option if issues
                  arise.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Enter an element name without these characters: ', ", |, : or %.</td>
          <td class="slds-cell-wrap">Your element name likely contains any one of the unsupported characters listed in
            the error message.</td>
          <td class="slds-cell-wrap">Rename the element and don’t use unsupported characters.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Enter a value that doesn’t use these Omniscript reserved names: ContextId,
            timeStamp, userName, userProfile, vlcPersistentComponent</td>
          <td class="slds-cell-wrap">Your Omniscript likely contains reserved words mentioned in the error
            message.</td>
          <td class="slds-cell-wrap">Replace the reserved word with an alternative term that carries the same
            meaning.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">An element with the same name already exists. Choose a unique name.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Another element in the same Omniscript has the same name.</li>

              <li>Name collision between elements in different steps.</li>

              <li>The element was copied and name wasn't changed.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Review all elements in your Omniscript. </li>

              <li>Identify the elements with the conflicting names. </li>

              <li>Decide which element should keep the name.</li>

              <li>Rename the other element with a unique name.</li>

              <li>Consider using prefixes to indicate the step or section, for example,
                <kbd>step1_firstName</kbd>,
                <kbd>step2_firstName</kbd>.
              </li>

              <li>Update any formulas or data mappings that reference the renamed element and save
                your changes.</li>

            </ol>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Looks like you don’t have permissions to update or delete this record. Contact
            your Salesforce admin or package provider for help. </td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The Omniscript is from a managed package and you don't have permissions to modify
                or delete it.</li>

              <li>Attempting to update a packaged Omniscript from outside the package
                namespace.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Verify the if the Omniscript is from a managed package.</li>

              <li>If you need to customize the Omniscript, clone it instead.</li>

              <li>Rename the cloned version with your own Type/SubType/Language combination.</li>

              <li>Make your desired modifications to the cloned version, save and activate your
                Omniscript.</li>

              <li>Update any formulas or data mappings that reference the renamed element and save
                your changes.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Contact the package provider or your Salesforce Administrator if you
                  need to make changes to packaged components. They may provide configuration options or
                  extension points that don't require modifying the packaged Omniscript directly.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">A reusable Omniscript can’t contain another reusable Omniscript.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The Omniscript is reusable.</li>

              <li>The Omniscript contains Omniscript elements (embedded Omniscripts).</li>

              <li>Attempting to make an Omniscript reusable after adding embedded Omniscripts</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Decide whether this Omniscript should be reusable or contain embedded Omniscripts. </li>

              <li>Option 1: Keep it reusable - Remove all embedded Omniscript elements</li>

              <li>Option 2: Allow embedding: Deselect the <strong class="uicontrol">Reusable</strong>
                checkbox.</li>

              <li>If you're removing embedded Omniscripts, consider using Integration Procedures
                instead. You can refactor the logic into Integration Procedures that can be called
                from the Omniscript.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Use Integration Procedures for shared business logic instead of nesting
                  reusable Omniscripts. This creates a cleaner architecture and avoids complexity in
                  Omniscript dependencies.</div>
              </div>
            </div>

          </td>
        </tr>
      </tbody></table>

## Flexcard Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">Error Message</td>
          <td class="slds-cell-wrap">Potential Causes</td>
          <td class="slds-cell-wrap">Potential Resolutions</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">A Flexcard with that Name field is already active. Enter something
            unique.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Another Flexcard with the same Name is already active.</li>

              <li>Attempting to activate a new version without deactivating the old one.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Search for Flexcards with the same Name field. </li>

              <li>Review them to determine which should remain active. </li>

              <li>Open the Flexcard you want to deactivate. </li>

              <li>Deselect the <strong class="uicontrol">Active</strong> checkbox to deactivate the Flexcard and
                save your changes. </li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_warning.png" alt="Warning"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> Deactivating a Flexcard immediately affects all users and processes
                  currently using it. Consider creating a new version instead of modifying the active
                  one if you need to maintain service continuity.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Looks like you don’t have access to delete that item. Contact your Salesforce
            admin or package provider for help. </td>
          <td class="slds-cell-wrap">You’re trying to delete an active Flexcard from a managed package and lack the
            access to do so. </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Verify the if the Flexcard is from a managed package.</li>

              <li>If you need to remove it from use, deactivate it instead of deleting. </li>

              <li>To do this, open the Flexcard and deselect the <strong class="uicontrol">Active</strong>
                checkbox. </li>

              <li>If you need a customized version of the Flexcard, clone it instead.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Contact the package provider or your Salesforce Administrator if you
                  need to make changes to packaged components. They may provide configuration options or
                  extension points that don't require modifying the packaged Flexcard directly.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">We can’t find a Flexcard with the name {name}. It may have been deactivated or
            deleted. Activate or re-create the Flexcard, embed it as a child card, and try
            again.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The name of the child Flexcard name is misspelled.</li>

              <li>The child Flexcard exists but is not active.</li>

              <li>The child Flexcard was deleted. </li>

              <li>The child Flexcard is in a different namespace. </li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>From App Launcher, find and select Note the child Flexcard name from the error
                message.</li>

              <li>Search for the child Flexcard by name.</li>

              <li>If found but inactive, activate it.</li>

              <li>If not found, verify the correct name.</li>

              <li>If name is incorrect, update the parent Flexcard configuration.</li>

              <li>In the parent Flexcard, locate the child Flexcard reference.</li>

              <li>Correct the name to match an existing, active Flexcard and save the parent
                Flexcard.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Child Flexcards must be activated before the parent Flexcard can
                  reference them. Create and test child Flexcards first, then configure parent Flexcards
                  to use them.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">We can’t find an active Omniscript with Type {type}, Subtype {subtype} and
            Language {language}. Activate it and try again.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The Omniscript’s Type/SubType/Language is incorrect.</li>

              <li>The Omniscript exists but is not active.</li>

              <li>The Omniscript was deleted.</li>

              <li>The Omniscript’s Type/SubType/Language was changed.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Note the Type, SubType, and Language from the error message.</li>

              <li>Search for the Omniscript with matching Type and SubType.</li>

              <li>Verify the Language matches.</li>

              <li>If found but inactive, activate the Omniscript.</li>

              <li>If not found, verify the correct Type/SubType/Language values.</li>

              <li>Return to your Flexcard and update the Omniscript reference with the correct
                values.</li>

              <li>Save your changes.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Make sure that the referenced Omniscript is active before activating
                  the Flexcard. If you're deploying both together, activate the Omniscript first.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">We can’t find an active Data Mapper with the name {name}. Activate it and try
            again.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The name of the Data Mapper is misspelled.</li>

              <li>The Data Mapper exists but is not active.</li>

              <li>The Data Mapper was deleted.</li>

              <li>The Data Mapper’s name was changed.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Note the Data Mapper name from the error message.</li>

              <li>Search for the Data Mapper by name.</li>

              <li>If found but inactive, activate it.</li>

              <li>If not found, verify the correct name.</li>

              <li>Return to your Flexcard, update the Data Mapper reference with the correct name,
                and save your changes.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Activate Data Mappers before activating Flexcards that reference them.
                  Test the Data Mapper independently to make sure that it returns the expected data
                  structure.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">We can’t find an active Integration Procedure with the name {name}. Activate it
            and try again.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The name of the Integration Procedure is incorrect.</li>

              <li>The Data Mapper exists but is not active.</li>

              <li>The Data Mapper was deleted.</li>

              <li>You’re using the wrong naming format (should use Type_SubType format).</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Note the Integration Procedure name from the error message.</li>

              <li>Search for the Integration Procedure.</li>

              <li>Verify that it exists and note its Type and SubType.</li>

              <li>If found but inactive, activate it.</li>

              <li>Return to your Flexcard.</li>

              <li>Update the Integration Procedure reference by using the format: Type_SubType, and
                save your changes.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-error"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_warning.png" alt="Warning"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Warning</span> Integration Procedures are referenced using their OmniProcessKey,
                  which follows the Type_SubType format. Make sure that you're using the correct format
                  when configuring the Flexcard.</div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">The Name and Author fields for this Flexcard can’t be changed. Instead, clone the
            Flexcard or create a new one. </td>
          <td class="slds-cell-wrap">
            <ul>
              <li>Attempting to rename an existing Flexcard.</li>

              <li>Attempting to change the Author of an existing Flexcard.</li>

              <li>The UniqueName is used by other components and can't be changed.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>If you need a different name or author, clone the Flexcard instead.</li>

              <li>Locate your Flexcard and clone it.</li>

              <li>Enter the new Name or Author.</li>

              <li>Make any other necessary changes to the cloned version and activate your new
                Flexcard.</li>

              <li>Update any components referencing the old Flexcard to use the new one.</li>

              <li>Deactivate the old Flexcard once all references are updated.</li>

            </ol>
          </td>
        </tr>
      </tbody></table>

## Integration Procedure Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">Error Message</td>
          <td class="slds-cell-wrap">Potential Causes</td>
          <td class="slds-cell-wrap">Potential Resolutions</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Enter a name that doesn't start with 'FileBased' for this Integration Procedure. </td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The Integration Procedure Name starts with <kbd>FileBased</kbd>.</li>

              <li>The Integration Procedure Type starts with <kbd>filebased</kbd>.</li>

              <li>The Integration Procedure SubType starts with
                <kbd>FileBased</kbd>.
              </li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Open your Integration Procedure.</li>

              <li>Check the Name, Type, and SubType fields.</li>

              <li>If any start with <kbd>FileBased</kbd>, choose a different
                prefix.</li>

              <li>Consider using prefixes like <kbd>File</kbd>,
                <kbd>Document</kbd>, <kbd>Data</kbd>, or your organization
                name.
              </li>

              <li>Update the error-prone fields and save your changes.</li>

            </ol>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">You reached the nesting limit of {number} levels for this data
            structure.</td>
          <td class="slds-cell-wrap">This happens when Integration Procedures have very deeply nested structures,
            specifically: <ul>
              <li>The JSON input schema has nested objects deeper than 10 levels.</li>

              <li>The JSON output schema has nested objects deeper than 10 levels.</li>

            </ul>
          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Review your JSON schema structure.</li>

              <li>Identify deeply nested sections.</li>

              <li>Flatten the structure by reducing nesting levels.</li>

              <li>Consider moving deeply nested data to separate Integration Procedures.</li>

              <li>Use arrays with flatter objects instead of deeply nested hierarchies.</li>

              <li>Restructure to keep nesting under 10 levels.</li>

              <li>Save the updated schema.</li>

            </ol>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">You reached the limit of {number} keys for this data structure.</td>
          <td class="slds-cell-wrap">
            <p>Integration Procedure JSON schemas have a maximum limit of 500 keys across the
              entire structure. This includes all keys at all nesting levels combined.
              Specifically:</p>
            <ul>
              <li>The JSON input schema contains more than 500 total keys.</li>

              <li>The JSON output schema contains more than 500 total keys.</li>

              <li>The schema includes large numbers of fields across multiple nested objects.</li>

            </ul>
          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Review your JSON schema.</li>

              <li>Count the total number of keys across all levels.</li>

              <li>Identify sections with excessive keys.</li>

              <li>Consider splitting the Integration Procedure into multiple smaller
                procedures.</li>

              <li>Remove unused or redundant keys.</li>

              <li>Use arrays to represent repeated structures instead of numbered keys.</li>

              <li>Consolidate related fields into sub-objects.</li>

              <li>Save the optimized schema.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png" alt="Tip"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> If you legitimately need more than 500 keys, consider breaking the
                  process into multiple Integration Procedures that can be chained together.</div>
              </div>
            </div>

          </td>
        </tr>
      </tbody></table>

## Data Mapper Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">Error Message</td>
          <td class="slds-cell-wrap">Potential Causes</td>
          <td class="slds-cell-wrap">Potential Resolutions</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">The sObject you selected for the Input Type field isn’t supported. Check
            Omnistudio documentation on Salesforce Help for supported alternatives.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The selected sObject is not supported for Data Mapper operations.</li>

              <li>The selected sObject is a system object that doesn't support queries.</li>

              <li>The selected sObject doesn't have the necessary API support to work with Data
                Mappers.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Review the sObject you selected as the input type and check Salesforce Help for
                supported objects.</li>

              <li>Consider using a different, related object that is supported.</li>

              <li>If you need data from the unsupported object, use an Integration Procedure with
                custom Apex instead.</li>

              <li>Update your Data Mapper configuration with a supported object and save your
                changes.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Most standard and custom objects are supported. If you encounter an unsupported
                  object, consider whether you can restructure your data flow to use a supported
                  alternative.</div>
              </div>
            </div>

          </td>
        </tr>
      </tbody></table>

## OmniAnalytics Errors

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">Error Message</td>
          <td class="slds-cell-wrap">Potential Causes</td>
          <td class="slds-cell-wrap">Potential Resolutions</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap"> OmniAnalytics isn’t enabled for your org. Contact your Salesforce admin for
            help. </td>
          <td class="slds-cell-wrap">
            <ul>
              <li>OmniAnalytics for Omnistudio isn’t enabled.</li>

              <li>Your org hasn't been configured for OmniAnalytics.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Log in as a System Administrator and from Setup, search for <strong class="uicontrol">Omnistudio
                  Settings</strong> or <strong class="uicontrol">Omni Interaction
                  Configurations</strong>.</li>

              <li>Locate the OmniAnalytics for Core setting and enable it.</li>

              <li>Save your changes and wait a few minutes for the change to take effect.</li>

              <li>Test if your analytics tracking works.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Verify that <a href="https://help.salesforce.com/s/articleView?id=ind.concept_decision_explainer.htm&amp;type=5&amp;language=en_US" target="_blank">Decision Explainer</a> is properly configured. </div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">Something went wrong. Check the format of the component definition ID, see if it
            belongs to the OmniTrackingComponentDef object, and if it’s in a valid Salesforce ID
            format.</td>
          <td class="slds-cell-wrap">
            <ul>
              <li>The ID is not in valid Salesforce ID format, with 15 or 18 characters.</li>

              <li>The ID doesn't belong to the OmniTrackingComponentDef object.</li>

              <li>The tracking component definition was deleted.</li>

              <li>The ID is null or malformed.</li>

            </ul>

          </td>
          <td class="slds-cell-wrap">
            <ol>
              <li>Verify the component definition ID you're using.</li>

              <li>Navigate to Setup &gt; Omnistudio &gt; Analytics Tracking and find the correct tracking
                component definition.</li>

              <li>Copy the correct ID from the record.</li>

              <li>Update your code or configuration with the correct ID.</li>

              <li>If the definition was deleted, create a new tracking component definition. See
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_omnianalytics_create_tracking_group_and_components_std.htm&amp;type=5&amp;language=en_US" target="_blank">Create a Tracking Group and Add Components to
                  Track</a>.
              </li>

              <li>Test the tracking again.</li>

            </ol>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Verify that <a href="https://help.salesforce.com/s/articleView?id=ind.concept_decision_explainer.htm&amp;type=5&amp;language=en_US" target="_blank">Decision Explainer</a> is properly configured.
                </div>
              </div>
            </div>

          </td>
        </tr>
      </tbody></table>