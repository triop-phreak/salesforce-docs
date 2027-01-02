---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93a0fd2130cb93185fa18299a05a952fc857ddb97472ba33b9344bcdbb5dfd89
title: 시작하기 전에 준비할 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bded3c35b57c80e10aaf708f8d6d6fb3acefcedf287deb6e4cb84b99b9881d62
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 시작하기 전에 준비할 사항

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

Microsoft Azure 기반 Tableau Server를 배포하려면 먼저 다음을 준비해야 합니다.

- Microsoft Azure 구독. 아직 구독이 없는 경우 [Microsoft Azure 체험 계정](https://azure.microsoft.com/ko-kr/pricing/free-trial/) 웹 사이트에서 무료 체험에 등록할 수 있습니다.
- Tableau Server 라이선스
    
    - 독립 실행형 Tableau Server 배포의 경우 [영업 팀에 문의](https://www.tableau.com/ko-kr/about/contact#contact_sales)하여 제품 키를 확인해야 합니다.
    - 클러스터 기반 배포의 경우 사용자 기반 라이선스(권한이 부여된 모든 Tableau Server 사용자 포함), 코어 기반 라이선스(최소 16개 코어 사용) 또는 Tableau Server 구독 라이선스가 필요합니다. 제품 키를 구하려면 [영업 부서에 문의](https://www.tableau.com/ko-kr/about/contact#contact_sales)하십시오.
    
    Tableau Server의 라이선스 옵션에 대한 자세한 내용은 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm)를 참조하십시오.
- 컴퓨터에 설치된 SSH(Secure Shell) 클라이언트 또는 RDP(원격 데스크톱 프로토콜). Microsoft Windows를 실행하는 컴퓨터에서 연결하는 경우 Linux를 실행하는 Azure VM에 연결하려면 [PuTTY](http://www.putty.org/)와 같은 SSH 클라이언트를 설치하거나 [xrdp](http://www.xrdp.org/)와 같은 RDP(원격 데스크톱 프로토콜) 클라이언트를 설치해야 합니다. 자세한 내용은 Microsoft Azure 웹 사이트에서 [Azure의 Linux VM에 연결하도록 원격 데스크톱 설치 및 구성(영어)](https://docs.microsoft.com/en-us/azure/virtual-machines/linux/use-remote-desktop)을 참조하십시오.
- Tableau Server 설치 프로그램. [Tableau Server 평가판 다운로드](http://www.tableau.com/ko-kr/products/server/download) 페이지에서 설치 프로그램을 다운로드할 수 있습니다.