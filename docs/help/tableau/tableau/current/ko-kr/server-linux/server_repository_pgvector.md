---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 889a7a6e358250ec9a18865391135b10dcdbf6fa366c175c15ea0d6263e71d71
title: Tableau Server 및 PostgreSQL의 pgvector 확장 프로그램 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74df166cf507cad821dd4440e81d1055874e49663f7499c6f71783b1959596e9
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 및 PostgreSQL의 pgvector 확장 프로그램 정보

버전 2026.3.0부터 Tableau Server에서 설치하는 서비스에는 pgvector 확장 프로그램이라고도 하는 오픈 소스 PostgreSQL 확장 프로그램이 필요합니다.이 확장 프로그램은 PostgreSQL을 실행하는 컴퓨터의 운영 체제 수준에 설치되어 있어야 하며, 설치되어 있는 경우 설치 또는 업그레이드 중 Tableau 관리 서비스에 의해 PostgreSQL에서 사용하도록 설정됩니다.이 항목에서는 Tableau Server 설치 또는 업그레이드 시 필요한 단계가 있는 경우 해당 단계를 설명합니다.

## Tableau Server 설치 또는 업그레이드에 대한 일반 지침

대부분의 설치 또는 업그레이드 시나리오에서는 추가 단계나 동작이 필요하지 않습니다.특별한 조치를 취해야 하는 유일한 경우는 다음과 같습니다.

- 외부 리포지토리로 Azure 또는 독립 실행형 PostgreSQL 설치를 사용하는 외부 리포지토리가 있는 신규 설치 또는 업그레이드:
    
    - 외부 리포지토리에 Azure 사용
        
        Azure를 사용하는 경우 Tableau Server를 설치하기 전에 pgvector 확장 프로그램을 운영 체제 수준에서 사용할 수 있고 PostgreSQL 서버의 허용 목록에서 액세스할 수 있는지 확인해야 합니다.자세한 내용은 [pgvector 오픈 소스 GitHub 리포지토리](https://github.com/pgvector/pgvector)의 설명서와 Azure 설명서를 참조하십시오.
        
        또는
    - 외부 리포지토리에 독립 실행형 PostreSQL 인스턴스 사용
        
        독립 실행형 외부 리포지토리를 사용하는 경우 사용 중인 PostgreSQL의 유형 및 버전에 따라 단계가 달라집니다.사용 중인 PostgreSQL 버전에 대한 설명서와 [pgvector 오픈 소스 GitHub 리포지토리](https://github.com/pgvector/pgvector)의 설명서를 참조하십시오.

기타 모든 설치 및 업그레이드 시나리오에서는 추가 단계가 필요하지 않습니다.기업의 일반적인 단계를 따르십시오.

- [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)
- [외부 PostgreSQL 리포지토리와 함께 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/server_external_repo_new_install.htm)
- [Tableau Server 업그레이드 개요](https://help.tableau.com/current/server-linux/ko-kr/upgrade.htm)
- [PostgreSQL의 새로운 주 버전을 위해 외부 리포지토리로 Tableau Server 업그레이드](https://help.tableau.com/current/server-linux/ko-kr/server_external_repo_upgrade_postgres.htm)

## 제품 호환성

아래 표에 Tableau Server에서 지원되는 PostgreSQL 버전이 나와 있습니다.이 표를 사용하여 외부 리포지토리용으로 설치할 PostgreSQL 버전을 확인하십시오.

**참고:** 모든 Tableau Server 버전의 최대 호환성 버전은 최소 부 버전 또는 이에 대한 부 업데이트입니다.예를 들어 PostgreSQL의 최소 호환 버전이 17.7인 경우 최대 호환 버전은 17.x입니다. 여기서 <x>는 7 이상입니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server 버전</th><th>PostgreSQL&nbsp;최소 호환 버전</th></tr><tr><td><p>2022.3.0 ~ 2022.3.7</p><p>2023.1.0 ~ 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 ~ 2022.1.19<p>2022.3.8 ~ 2022.3.19</p><p>2023.1.5 ~ 2023.1.15</p><p>2023.3.0 ~ 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 ~ 2022.3.x<p>2023.1.16 ~ 2023.1.x</p><p>2023.3.9 ~ 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 ~ 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 ~ 2024.2.13<p>2025.1.0 ~ 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 ~ 2024.2.16<p>2025.1.7 ~ 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 ~ 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x ~ 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## 이 작업을 수행할 수 있는 사용자

Tableau Server 관리자는 Tableau Server를 업그레이드하고 구성할 수 있습니다.