---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6cb58fdb550ad11e0eda9b550a9826f4a62129249a7bd1bea79a8a4c935e22b
title: Customize a Component with Template Extensibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/create-a-custom-component.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/create-a-custom-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19487363d3871d06640e4fa74f03b34d7c5092058f12e7d3d77afe913280ce8f
products:
  - B2C Commerce
---
# Customize a Component with Template Extensibility

In this tutorial, we'll use [template extensibility](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/template-extensibility.html) to create a custom component for a site. In this example, we'll create a custom footer. Because a footer is an existing component in the base template and we don’t want to change the page layout, we’ll override the footer at the component level.

For more guidance, see this documentation: [Best Practices](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/template-extensibility.md#template-extensibility-best-practices) and [Troubleshoot](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/template-extensibility.md#troubleshoot-template-extensibility).

Before running the commands in this tutorial, replace any placeholders with actual values. Placeholders are formatted like this: `$PLACEHOLDER`.

**tip:** Use the headings on the right side of the page to move through this tutorial.

## Prerequisite

To complete this tutorial, do either of these:

1. Use a project created with PWA Kit version 3.x.

   or

2. If you don’t have a project, create a PWA Kit project by running:

   `npx @salesforce/pwa-kit-create-app@latest ——outputDir $PATH/TO/NEW/LOCAL/PROJECT`


## 1. Create Files to Override the Defaults

<style>
ul.no-bullets {
    list-style-type: "a. ";
}
</style>

<ul type="a">
  <li> Under <code>overrides/app</code>, create a folder called <code>components</code>.</li>
  <li> In the <code>components</code> folder, create a folder called <code>footer</code>.</li>
  <li> In the <code>footer</code> folder, create a file called <code>index.jsx.</code> </li>
</ul>

The new folders and file have this structure:

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/footer-folder.png)

## 2. Create a Custom Footer

Add this code to `overrides/components/footer/index.jsx`:

```jsx
import React from "react";

import {
  Box,
  Container,
  Stack,
  Text,
  Link,
  Icon,
  Input,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  SocialFacebookIcon,
  SocialTwitterIcon,
  SocialInstagramIcon,
} from "@salesforce/retail-react-app/app/components/icons";

const Footer = () => {
  return (
    <Box
      bg={useColorModeValue("gray.50", "gray.900")}
      color={useColorModeValue("gray.700", "gray.200")}
    >
      <Container as={Stack} maxW={"6xl"} py={10}>
        <Stack direction={{ base: "column", md: "row" }} spacing={4}>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/faq">FAQ</Link>
        </Stack>
        <Stack
          direction={{ base: "column", md: "row" }}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text>
            © {new Date().getFullYear()} Your Company Name. All rights reserved
          </Text>
          <Stack direction={"row"} spacing={6}>
            <Icon as={SocialFacebookIcon} />
            <Icon as={SocialTwitterIcon} />
            <Icon as={SocialInstagramIcon} />
          </Stack>
        </Stack>
        <Stack
          direction={{ base: "column", md: "row" }}
          spacing={4}
          mt={10}
          alignItems={"center"}
        >
          <Text>Subscribe to our newsletter</Text>
          <Input placeholder="Your email address" />
          <Button>Subscribe</Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
```

## 3. Preview Your Homepage

<style>
ul.no-bullets {
    list-style-type: "a. ";
}
</style>

<ul type="a">
  <li> Run <code>npm start</code>.</li>
  <li> Go to <a href=http://localhost:3000/my-new-route> http://localhost:3000</a>.</li>
</ul>
On the homepage, the footer looks similar to the one shown below. For example, the background color and wording are customized.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/new-footer.png)

## 4. Deploy Your Bundle

<style>
ul.no-bullets {
    list-style-type: "a. ";
}
</style>

<ul type="a">
  <li> Make sure that your project includes the <a href=https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/template-extensibility.html#required-project-file> Required Project Files</a> in the <code>overrides</code> folder.</li>
  <li><a href=https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pushing-and-deploying-bundles.html>Deploy your bundle</a>.</li>
</ul>

## See Also

- [Template Extensibility](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/template-extensibility.html)
- [Retail React App](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/retail-react-app.html)
