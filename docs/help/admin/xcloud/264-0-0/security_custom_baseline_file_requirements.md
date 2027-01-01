---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0478e0f6a13538ba1d1a7a3c43e7c4af3c78e8517f88769c26615259693dda00
title: Custom Baseline File Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_custom_baseline_file_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_custom_baseline_file_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d6318047abcba8ac4aa04f1d8c1ecc6934ebae0abf54c146b05fa24e9c17271
description: To import your Health Check custom baseline successfully, make sure that your file and settings meet the requirements.
products:
  - Security
release: "264"
---
# Custom Baseline File Requirements

To import your Health Check custom baseline successfully, make sure that your file and settings meet the requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## XML File

Use a valid XML file that has English language characters. The file can’t be larger than 20 KB. Make sure that each value is surrounded in quotation marks.

## Custom Baseline Security Setting Fields and Values

You can’t add or delete the Health Check settings from the file, but you can change their risks and values.

There are four risk categories: High-Risk, Medium-Risk, Low-Risk, and Informational. The risk categories affect your Health Check score, with High-Risk settings counting the most, Low-Risk settings counting the least, and Medium-Risk settings in the middle. You can move settings into any risk category. Settings in the Informational category don’t factor into your Health Check score, so move unnecessary settings to this category rather than deleting them.

Each security setting shows in Health Check as compliant, warning, or critical. These statuses guide you to increase security. Assign values to each status in the import file.

There are three setting types: boolean, numeric range, and enum. The values that you can assign to each setting depend on the setting type.

Boolean Security Settings

Boolean settings have two attributes: compliant and noncompliant. Compliant values correspond to checkboxes in security settings. A Boolean value of `“true”` indicates selecting the checkbox, and `“false”` represents deselecting it. Noncompliant attributes can take either `warning` or `critical` values.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important You can’t change boolean compliant values in Health Check, but you can change noncompliant values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:56.41748942172073%">
          <col style="width:43.58251057827927%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43908e113">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43908e116">Accepted Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">LoginAccessPolicies.adminLoginAsAnyUser</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“false”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">PasswordPolicies.minOneDayPasswordLifetime</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”— compliant</li>

                <li>“warning” or “critical”— noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">PasswordPolicies.obscureSecretAnswer</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.clickjackNonSetup</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.clickjackSetup</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.clickjackVisualForceHeaders</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.clickjackVisualForceNoHeaders</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.contentSniffingProtection</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.cspOnEmail</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.csrfGet</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.csrfPost</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.enableSmsIdentity</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.enforceLoginIp</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”— noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.forceLogoutOnTimeout</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.forceRelogin</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.icOn2faRegistration</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.icOnEmailChange</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.lockSessionsToDomain</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.redirectionAllowUntrusted</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“false”—compliant</li>

                <li>“warning” or “critical”—noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.requireHttpOnly</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”— compliant</li>

                <li>“warning” or “critical”— noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">SessionSettings.xssProtection</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“true”— compliant</li>

                <li>“warning” or “critical”— noncompliant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e113 ">UserPIISettings.enforceNameVisibility</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e116 ">
              <ul>
                <li>“enabled”— compliant</li>

                <li>“disabled”— noncompliant</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Numeric range values are positive integers extended to one decimal place. You provide compliant and warning values only for numeric range settings. Critical values are assumed based on the other values in the settings. Each setting has specific validation rules, so enter only acceptable values.

  
| Setting | Compliant Value | Warning Value |
| --- | --- | --- |
| CertificateAndKeyManagement.certExpiration | Number of days—any integer between “0.0” and “180.0” | Any integer between “0.0” and “180.0” that’s less than the compliant value. Any value less than the warning value shows as critical. |
| CertificateAndKeyManagement.expiredCert | Any integer “0.0” or greater | Any integer greater than the compliant value. Any value greater than the warning value shows as critical. |
| CertificateAndKeyManagement.keySize | “4096.0”, “3072.0”, or “2048.0” | “4096.0”, “3072.0” or “2048.0.” To not allow the 2048 or 3072 key sizes, enter a compliant value of “4096.0” and a warning value of any number between “3072.0” and “4096.0.” To not allow the 2048 key size only, enter a compliant value of “4096.0” and a warning value of any number between “2048.0” and “3072.0.” |
| FileUploadAndDownloadSecurity.hybridSecurityRiskFileTypes | Any integer “0.0” or greater | Any integer greater than the compliant value. Any value greater than the warning value shows as critical. |
| GuestUserAccess.guestEditAccess | Any integer “0.0” through “4.0” | Any integer “5.0” through “9.0”. Any value “10.0” or greater shows as critical. |
| GuestUserAccess.guestReadAccess | Any integer “0.0” through “4.0” | Any integer “5.0” through “9.0”. Any value “10.0” or greater shows as critical. |
| PasswordPolicies.history | Any integer between “0.0” and “24.0” | Any integer between “0.0” and “24.0” that’s less than the compliant value. Any value less than the warning value shows as critical. |
| PasswordPolicies.minPasswordLength | Any integer between “5.0” and “50.0” | Any integer between “5.0” and “50.0” that’s less than the compliant value. Any value less than the warning value shows as critical. |
| RemoteSiteSettings.remoteSiteSettings | Maximum number of remote site settings allowed—any integer greater than “0.0” | Any integer greater than the compliant value. Any value greater than the warning value shows as critical. |
| SharingSettings.orgWideDefaults | Any integer between "0.0" and "1.0" | Any integer between "0.0" and "1.0" that’s greater than the compliant value. |

Enum values allow you to choose from provided string texts. Use all the possible values, and decide whether they’re compliant, warning, or critical status. Enum values are case sensitive. You can assign multiple enum names to one status by separating them with commas. For example, compliant="FifteenMinutes,ThirtyMinutes,SixtyMinutes,TwoHours".

To leave a status empty, use all values. For example, divide the values between compliant and critical and leave warning empty: `warning=“”`. Don't leave the compliant status empty.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important Use every accepted value in each setting. If a value is missing, the file doesn’t import.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:56.41748942172073%">
          <col style="width:43.58251057827927%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43908e704">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43908e707">Accepted Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e704 ">PasswordPolicies.complexity</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e707 ">
              <ul>
                <li>“UpperLowerCaseNumericSpecialCharacters”</li>

                <li>“UpperLowerCaseNumeric”</li>

                <li>“SpecialCharacters”</li>

                <li>“AlphaNumeric”</li>

                <li>“NoRestriction” (highest risk)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e704 ">PasswordPolicies.expiration</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e707 ">
              <ul>
                <li>“ThirtyDays”</li>

                <li>“SixtyDays”</li>

                <li>“NinetyDays”</li>

                <li>“SixMonths”</li>

                <li>“OneYear”</li>

                <li>“Never” (highest risk)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e704 ">PasswordPolicies.lockoutInterval</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e707 ">
              <ul>
                <li>“Forever” (admin must reset)</li>

                <li>“SixtyMinutes”</li>

                <li>“ThirtyMinutes”</li>

                <li>“FifteenMinutes” (highest risk)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e704 ">PasswordPolicies.maxLoginAttempts</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e707 ">
              <ul>
                <li>“ThreeAttempts”</li>

                <li>“FiveAttempts”</li>

                <li>“TenAttempts”</li>

                <li>“NoLimit” (highest risk)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e704 ">PasswordPolicies.questionRestriction</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e707 ">
              <ul>
                <li>“DoesNotContainPassword”</li>

                <li>“None” (highest risk)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e704 ">SessionSettings.timeout</td>

            <td data-label="Accepted Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d43908e707 ">
              <ul>
                <li>“FifteenMinutes”</li>

                <li>“ThirtyMinutes”</li>

                <li>“SixtyMinutes”</li>

                <li>“TwoHours”</li>

                <li>“FourHours”</li>

                <li>“EightHours”</li>

                <li>“TwelveHours”</li>

                <li>“TwentyFourHours” (highest risk)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

![Image of a Custom Baseline XML file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/health_check/cb_baseline_xml_example.png)

#### See Also

- [Create a Custom Baseline for Health Check](https://help.salesforce.com/s/articleView?id=xcloud.security_custom_baseline_create.htm&release=264.0.0&type=5 "You can import up to five custom baselines to compare your security settings with your standards instead of the Salesforce recommended standards. For example, if you’re in financial services, you can create a custom security baseline by using FINRA standards.")