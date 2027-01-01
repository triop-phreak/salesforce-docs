---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b75ea6d658fb73f50c0176ac0f2b98a7766d10177e0cc3e097f4005309c95b9a
title: Standard Fields Used in Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_map_provider_search_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_map_provider_search_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69b78be9d9d81c6c0e364b7fbdb1c6a7a8b64c67d0166da3881c0acb0d4ca7b2
description: The Care Provider Searchable Field object stores data from the Healthcare Provider and Healthcare Practitioner Facility objects. It improves the speed and scalability of allowing users to search for providers.
products:
  - Health
release: "264"
---
# Standard Fields Used in Provider Search

The Care Provider Searchable Field object stores data from the Healthcare Provider and Healthcare Practitioner Facility objects. It improves the speed and scalability of allowing users to search for providers.

Here’s the set of standard fields in the Provider data model and other standard objects that are already mapped to the Care Provider Searchable Field object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:38.46153846153847%">
          <col style="width:30.76923076923077%">
          <col style="width:15.384615384615385%">
          <col style="width:15.384615384615385%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84979e48">Source Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84979e51">Target Field in Care Provider Searchable Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84979e54">For Practitioners</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84979e57">For Facilities</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">Account.Name</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">FacilityName</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">Account.Name</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">ProviderName</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">Account.OperatingHoursId</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">OperatingHours</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 "><samp class="parmname">Account.PersonGender</samp> or
              <samp class="parmname">Contact.Gender</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">ProviderGender</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">Account.Phone</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">FacilityPhone</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">Account.PhotoUrl</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">PhotoUrl</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">BoardCertification.CertificationType</samp>
              </p>
              <p style="margin-bottom:0;"><samp class="parmname">BoardCertification.HealthcareProvider</samp> must
                also be specified.</p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">CertificationType</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">BusinessLicense.JurisdictionCountry</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">LicenseJurisdictionCountry</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">BusinessLicense.JurisdictionRegion</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">LicenseJurisdictionRegion</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">BusinessLicense.JurisdictionState</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">LicenseJurisdictionState</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">BusinessLicense.Name</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">LicenseName</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">BusinessLicense.Status</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">LicenseStatus</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">CareService.Name</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">Service</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">CareSpecialty.SpecialtyType</samp>
              </p>
              <p style="margin-bottom:0;">Sourced from a Care Provider Facility Specialty record, which
                connects a facility
                (<samp class="parmname">CareProviderFacilitySpecialty.AccountId</samp>)
                to a care specialty
                (<samp class="parmname">CareProviderFacilitySpecialty.SpecialtyId</samp>).
                All source records must be Active.</p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">Specialty</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">CareSpecialty.SpecialtyType</samp>
              </p>
              <p style="margin-bottom:0;">Sourced from a Care Provider Facility Specialty record, which
                connects a Healthcare Practitioner Facility record
                (<samp class="parmname">CareProviderFacilitySpecialty.PractitionerFacilityId</samp>)
                to a care specialty
                (<samp class="parmname">CareProviderFacilitySpecialty.SpecialtyId</samp>).
                The Healthcare Practitioner Facility record then connects the
                facility
                (<samp class="parmname">HealthcarePractitionerFacility.AccountId</samp>)
                to a practitioner
                (<samp class="parmname">HealthcarePractitionerFacility.PractitionerId</samp>).
                All source records must be Active.</p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">Specialty</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">Contact.Name</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">ProviderName</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">Contact.PhotoUrl</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">PhotoUrl</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">HealthcareFacilityNetwork.Account</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">PlanType</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">HealthcareFacilityNetwork.PanelStatus</samp>
              </p>
              <p><kbd>PanelStatus = Open</kbd> indicates
                <kbd>Accepting New Patient = true</kbd>.
              </p>
              <p style="margin-bottom:0;"><samp class="parmname">Account</samp> must be provided. If
                <samp class="parmname">PractitionerFacility</samp> is also provided, facility is
                assumed.
              </p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">IsAcceptingNewPatients</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">HealthcareFacilityNetwork.PanelStatus</samp>
              </p>
              <p><kbd>PanelStatus = Open</kbd> indicates
                <kbd>Accepting New Patient = true</kbd>.
              </p>
              <p style="margin-bottom:0;"><samp class="parmname">PractitionerFacility</samp> must be provided.</p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">IsAcceptingNewPatients</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">HealthcareFacilityNetwork.PractitionerFacility</samp>
              </p>
              <p style="margin-bottom:0;"><samp class="parmname">HealthcareFacilityNetwork.Name</samp> and
                <samp class="parmname">PayerNetwork.Name</samp> must also be
                populated.
              </p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">PlanType</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 "><samp class="parmname">HealthcareProvider</samp> lookup</td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">Provider</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">HealthcareProvider.ProviderType</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">ProviderType</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">HealthcareProviderNpi.Account</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">NationalProviderIdentifier</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">&nbsp;</td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">HealthcareProviderNpi.Practitioner</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">NationalProviderIdentifier</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">HealthcareProviderTaxonomy.TaxonomyType</samp>
              </p>
              <p><samp class="parmname">Taxonomy.TaxonomyType</samp> must also be
                specified.</p>
              <p style="margin-bottom:0;">Not valid for a practitioner-facility combination.</p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">SubSpecialty</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">HealthcarePractitionerFacility.OperatingHoursId</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">OperatingHours</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">HealthcareServiceDetail.DetailCode</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">ServiceCode</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">HlthCareProvTreatedCondition.Condition</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">Condition</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">MemberPlan.PayerNetwork</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">PlanType</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <p>
                <samp class="parmname">PersonEducation.EducationLevel</samp>
              </p>
              <p style="margin-bottom:0;"><samp class="parmname">Degree</samp>, <samp class="parmname">Status</samp>,
                <samp class="parmname">DegreeEarner</samp>, and
                <samp class="parmname">HealthCareProvider</samp> must also be
                specified.
              </p>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">EducationLevel</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Source Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e48 ">
              <samp class="parmname">PersonLanguage.Language</samp>
            </td>

            <td data-label="Target Field in Care Provider Searchable Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e51 ">
              <samp class="parmname">LanguagesSpoken</samp>
            </td>

            <td data-label="For Practitioners" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e54 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/checkmark_16x16.png" alt="checkmark"></span>
            </td>

            <td data-label="For Facilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d84979e57 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

- **[Assign the Permissions Required to Sync Provider Search Data](https://help.salesforce.com/s/articleView?id=ind.hc_provider_search_fields_integration_user.htm&release=264.0.0&type=5)**  
    Provider Search uses a Data Processing Engine definition to create and refresh data in Care Provider Searchable Field records. To ensure that the definition runs smoothly, assign the required field access to the Analytics Cloud integration and system administrator users.
- **[Assign the Permissions Required to Use Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_fields_users.htm&release=264.0.0&type=5)**  
    To search for providers and view the search results, users need the Health Cloud Provider Search permission set and access to several fields. You must also grant access to the Analytics Cloud Integration User profile, which is used by the Data Processing Engine definition to generate searchable records.
- **[Use Custom Fields to Run Provider Searches](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_custom_fields.htm&release=264.0.0&type=5)**  
    In addition to the standard fields in the Provider data model, you can also run searches for providers using custom fields. To use your custom fields with Provider Search, map them to custom fields in the Care Provider Searchable Field object. You can also create custom fields to set up dependent picklists to help users search more easily.

#### See Also

- [Health Cloud Developer Guide: Care Provider Searchable Fields object](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_careprovidersearchablefield.htm)