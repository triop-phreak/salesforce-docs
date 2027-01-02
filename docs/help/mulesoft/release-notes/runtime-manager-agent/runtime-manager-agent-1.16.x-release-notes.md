---
product: Release Notes
version: master
keywords: mule, agent, release notes
---

# Runtime Manager Agent 1.16.x Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## 1.16.0

**Aug 4, 2023**

> [!IMPORTANT] Mule Agent releases starting with 1.16.0 are only compatible with the Mule Runtime
> Engine versions 3.9.5-202308 and later (and viceversa). This version won’t be able to load Mule
> Runtime versions older than 3.9.5-202308. This is a joint release with Mule Runtime 3.9.5-202308
> monthly release

### Fixed Issues

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue</p></td><td><p>ID</p></td></tr><tr><td><p>Security upgrades: snakeyaml 2.0, jersey-media 2.39.1 and jackson-core 2.15.0</p></td><td><p>W-13193206, W-13078073, W-12770203</p></td></tr><tr><td><p>Shutdown keepalive service upon mule deletion</p></td><td><p>W-12235306</p></td></tr></tbody></table>

### Compatibility

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Software</p></td><td><p>Version</p></td></tr><tr><td><p>Mule Runtime</p></td><td><p><strong>3.9.5-202308 and later</strong></p></td></tr><tr><td><p>API Gateway</p></td><td><p>2.x and later</p></td></tr><tr><td><p>Java</p></td><td><p>JRE 1.8.0 [Oracle, IBM, OpenJDK]</p></td></tr><tr><td><p>OS</p></td><td><p>MacOS 10.11.x, HP-UX 11i v3, AIX 7.2, Windows 2016 Server, Windows 10, Solaris 11.3, RHEL 7, Ubuntu Server 16.04</p></td></tr><tr><td><p>Runtime Manager</p></td><td><p>v2.12.0 and later</p></td></tr></tbody></table>

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
