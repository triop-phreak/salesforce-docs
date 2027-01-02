---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bee7437c388e17738275e60a596177a3a467707d0d2ce82af6a44b7067ab7e06
title: Tableau 버전 호환성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4f77a869ab2bc33b0d676a6317ac5ab6f0e1c6cc2aff4b19460f9d17b479f92
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 버전 호환성

이 문서는 다양한 버전 번호 형식에 대한 내용과 버전 번호를 찾는 방법을 설명합니다. 자세한 내용은 [호환성 문제 찾기 및 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_compatibility.htm)을 참조하십시오.

## 버전 번호 형식

_릴리스 업그레이드_는 Tableau가 새로운 기능을 제공하고 제품의 디자인을 업데이트할 때 제공됩니다. _유지 관리 업그레이드_는 제품에 보안 및 버그 수정을 포함하기 위해 제공됩니다.

2022.3부터 Tableau Desktop 및 Tableau Server와 Tableau Prep Builder의 버전 번호는 동일한 순서를 따릅니다.

이전 릴리스에서는 버전 번호가 동일한 순서를 따르지 않았습니다. 예:

|   | 릴리스 업그레이드 예 | 첫 번째 유지 관리 버전 예 |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop 및 Server | 2022.1 | 2022.1.1 |

릴리스 버전에는 다양한 새로운 기능과 업데이트가 포함되는 경우가 많습니다. 이러한 기능이 없는 이전 버전의 Tableau Server에 업데이트된 통합 문서 또는 흐름을 게시하면 통합 문서 또는 흐름이 호환되지 않습니다.

_유지 관리_(또는 소수점) 릴리스 버전에는 호환성 문제가 없습니다. 예를 들어 Tableau Desktop 버전 2022.2.1과 Tableau Desktop 2022.2.2 또는 Tableau Desktop 2022.1.4와 Tableau Server 버전 2022.1.7 사이에는 호환성 문제가 없습니다.

하지만 한 가지 예외가 있습니다. Tableau가 유지 관리 릴리스에서 새 커넥터 지원을 추가하는 경우가 있습니다. 이로 인해 Tableau Desktop을 업그레이드하고 Tableau Server를 업그레이드하지 않은 경우 Tableau Desktop과 Tableau Server 간에서 호환성 문제가 발생할 수 있습니다.

## 버전 찾기

UI에서 릴리스 번호를 확인하여 Tableau 제품의 설치된 주 버전과 부 버전을 찾을 수 있습니다.

### Tableau Prep Builder

제품의 릴리스 버전을 확인하려면 Tableau Prep Builder를 열고 상단 메뉴에서 다음 중 하나를 수행합니다.

- **Windows**: 상단 메뉴에서 도움말 > Tableau Prep Builder 정보 또는 Tableau Prep 정보를 클릭합니다.
- **Mac**: 상단 메뉴에서 Tableau Prep Builder > Tableau Prep Builder 정보 또는 Tableau Prep > Tableau Prep 정보를 클릭합니다.

### Tableau Prep Conductor

Tableau Prep Conductor는 Tableau Server 버전 2019.1에 Data Management의 일부로 도입되었습니다. Tableau Server에서 실행되도록 흐름을 예약하려면 Tableau Server 버전 2019.1 이상을 사용해야 하며, Tableau Prep Conductor를 사용하도록 설정해야 합니다.

### Tableau Desktop

사용 중인 제품의 버전을 확인하려면 Tableau Desktop이 열려 있는 상태에서 다음을 수행합니다.

**Windows**

상단 메뉴에서 도움말 > Tableau 정보를 선택합니다.

**Mac**

상단 메뉴에서 Tableau > Tableau 정보를 선택합니다.

### Tableau Server

Tableau Server 버전을 확인하려면 웹 브라우저에서 Tableau Server를 엽니다. 상단 메뉴 모음에서 오른쪽 맨 위의 정보 아이콘 ![원 안의 물음표입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_info_icon_server.png)을 클릭하고 Tableau Server 정보를 선택합니다. 사용 중인 Tableau Server 버전을 알려 주는 대화 상자가 열립니다.

### Tableau Cloud

Tableau Cloud의 버전을 찾으려면 웹 브라우저에서 Tableau Cloud을 엽니다. 상위 메뉴 모음에서 오른쪽 맨 위의 정보 아이콘을 클릭하고 Tableau Cloud 정보를 선택합니다. 사용 중인 Tableau Cloud 버전을 알려 주는 대화 상자가 열립니다.

Tableau Prep Conductor는 Tableau Cloud 버전 2019.3에 Data Management의 일부로 도입되었습니다. Tableau Cloud에서 실행되도록 흐름을 예약하려면 Tableau Cloud 버전 2019.3 이상을 사용해야 하며, Tableau Prep Conductor를 사용하도록 설정해야 합니다.

## 이 섹션의 다른 문서