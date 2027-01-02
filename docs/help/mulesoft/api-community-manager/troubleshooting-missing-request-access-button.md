---
product: API Community Manager
---

# Missing Request Access ButtonConfiguration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If a published API version is not showing the **Request access** button:

1.  Ensure that the API version is managed in API Manager.

2.  If it is not, click **Import from Exchange**.

3.  Ensure that the API version has at least one endpoint defined.

4.  Label the endpoint.

5.  This label displays in your community.

6.  Ensure that at least one of the API version’s endpoints is configured as public in Exchange.

In the community builder, check the audience targeting settings of the
[API Access Requester](acm-lightning-components#api-access-requester) Lightning component. To make
the API Access Requester appear to all members, ensure that it is not assigned to any audience. To
make it appear only to a specific audience, ensure that it is assigned to the correct audience, and
verify it by viewing the page while logged in to an account that is a member of this audience.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
