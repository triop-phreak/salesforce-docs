---
product: API Experience Hub
---

# Limitations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This release has the following limitations:

- API Experience Hub does not use platform cache.

- API Experience Hub functions at the main organization level only.

- A Salesforce organization can’t connect to more than one Anypoint organization.

- Multiple portals per Salesforce organization aren’t supported.

- API Groups aren’t available.

- The maximum number of user groups is 100.

- New portals can have a maximum of 7,000 services.

- Existing portals can have a maximum of 350 services.

  Don’t make changes to the permissions of the out-of-the-box Teams created in Access Management for
  API Experience Hub. Each service added to the portal uses two permissions and Access Management
  has a limit of 1,000 permissions per team.

- Enable scalability on the **Catalog management** page to increase the maximum number of services
  to 7,000 for the portal. After you enable this option, you can’t revert to the portal version that
  supports up to 350 services.

  For more information, see
  [Opt in to Increase the Number of Services in the Portal](managing-apis#opt-in-to-increase-the-number-of-services-in-the-portal).

- API Experience Hub isn’t certified for use on mobile devices. Some functionality works on mobile
  devices, but some functionality such as the API Console does not.

- IP restrictions aren’t supported. For more information, see the [Troubleshooting](troubleshooting)
  section.

- Validation rules can’t be applied to standard objects that are created during the Salesforce
  linking process. For more information, see the [Troubleshooting](troubleshooting) section for a
  work around.

- The maximum pending user registration requests is 500. For more information, see
  [Managing Users](managing-users).

- The community portal’s default name API Experience Hub can’t be changed. Changing the name of the
  portal generates errors in the configuration.

- You can’t change the names of services in API Experience Hub.

- API Experience Hub Lightning custom components support English only. For more information, see
  [API Experience Hub Lightning Components](api-experience-hub-lightning-components)

- Microsoft Azure OpenID Connect isn’t supported.
