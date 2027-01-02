---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72466d39f10e9eddb672945646c6e496c72a6cbe434966bb4b41929269fd8844
title: Microsoft Azure 기반 Tableau Server 배포 옵션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b2ae9af3c68b05407212ea9ca0a117f111935c788fd1eb68ee470e6766d21c1
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft Azure 기반 Tableau Server 배포 옵션

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

자체 배포를 사용하거나, Azure 빠른 시작을 통해 Linux를 실행하는 단일 VM에 배포하거나, Azure Marketplace VM의 미리 구성된 배포를 통해 Microsoft Azure 기반 Tableau Server를 배포할 수 있습니다. 다음 표에는 각 옵션의 차이점이 나와 있습니다.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Azure VM 자체 배포</th><th style="text-align: center;">Azure Quick Start</th><th style="text-align: center;">Azure Marketplace VM</th></tr><tr><td>프로덕션 지원</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td></tr><tr><td>VM을 바꾸지 않고 Tableau 업그레이드</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td></tr><tr><td>Linux에서 설치</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td></tr><tr><td>Windows에서 설치</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>스케일업</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>스케일아웃(노드 추가)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td></tr><tr><td>Active Directory 지원</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>BYOL 라이선스</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr></tbody></table>

각 배포 옵션에 대한 자세한 내용이 아래에 설명되어 있습니다.

- **Azure VM에 자체 배포** – 가장 유연한 배포 옵션이며 Tableau Server를 환경에 맞게 사용자 지정할 수 있습니다. 단기간 동안만 실행할 시스템(테스트 또는 평가용)을 시작하는 경우 Azure Marketplace VM의 Tableau Server를 대신 사용하십시오.
    
    Tableau Server를 Azure VM에 자체 배포하는 옵션은 간소화된 구성으로 시작해서 나중에 확장해야 하는 개발, 테스트 및 프로덕션 환경에 권장됩니다.
    
    자체 배포에 대한 자세한 내용은 [단일 Microsoft Azure 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_azure_single_server.htm)를 참조하십시오. 분산 환경의 배포에 대한 자세한 내용은 [분산 환경의 Microsoft Azure 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_azure_multiple_server.htm)를 참조하십시오.
- **Azure 기반 Tableau Server 빠른 시작** – Azure Resource Manager 템플릿을 사용하여 CentOS, RHEL(Redhat Enterprise Linux) 또는 Ubuntu Server를 실행하는 독립 실행형 Azure VM에 모든 필요한 인프라 요소와 함께 Tableau Server를 설치합니다. 이 배포 전략을 사용하면 빠르게 라이브로 전환하고 전체 비용을 절감할 수 있습니다.
    
    Azure 기반 Tableau Server 빠른 시작은 단순하게 시작하지만 나중에 스케일업 또는 스케일아웃해야 할 수 있는 개발, 테스트 및 프로덕션 환경에 권장됩니다. 자체 라이선스(BYOL)를 사용하거나 [영업 팀에 문의](https://www.tableau.com/ko-kr/about/contact#contact_sales)하여 제품 키를 확인할 수 있습니다. VM을 바꾸지 않고도 Tableau Server를 업그레이드할 수 있습니다. 빠른 시작을 사용하여 Tableau Server를 설치하는 것에 대한 자세한 내용은 Microsoft 웹 사이트에서 [Tableau Server Linux 단일 노드(영문)](https://azure.microsoft.com/ko-kr/resources/templates/tableau-server-single-node/)를 참조하십시오.
- **Azure Marketplace VM** – 미리 구성된 서버 이미지에 따라 Microsoft Azure에 Tableau Server를 설치하고 실행할 수 있는 가장 빠른 방법 중 하나는 Azure Marketplace를 통하는 것입니다. 이 옵션은 Windows를 실행하는 Azure VM에 Tableau Server를 설치합니다. Azure Marketplace의 Tableau Server는 BYOL(Bring Your Own License) 모델을 통해서만 제공됩니다. Azure VM에서 Tableau Server를 설치하고 실행한 후 Tableau Server 라이선스를 구매하고 연결된 제품 키를 활성화할 수 있습니다. Tableau Server Azure Marketplace VM은 단기간의 테스트 및 개념 검증 환경에만 권장됩니다.
    
    Azure Marketplace VM을 설치하려면
    
    1. Azure Portal Marketplace로 이동하고 “Tableau Server”를 검색합니다.
    2. Tableau Server를 선택하고 이미지를 만듭니다.
    3. 구독 정보를 입력하고 리소스 그룹 및 배포 위치를 선택합니다.
    4. 가상 컴퓨터 크기를 선택합니다.
    5. 디스크 유형, 저장소 계정, 서브넷 등의 선택적 기능을 구성합니다.
    6. 서버 구성의 유효성을 검사합니다.
    7. Tableau Server를 배포합니다.

Tableau Server의 라이선스 옵션에 대한 자세한 내용은 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm)를 참조하십시오.