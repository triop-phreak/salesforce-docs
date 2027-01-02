---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38064a3dd4a2733b310ba41210c31cce6876860fd61e89dee87d829068e3aff9
title: Alibaba Cloud 기반 Tableau Server 배포 옵션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 784e837f71a64c5119a9889c40456aa7290a12fd76b93fef5321f2f71a6ef44a
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Alibaba Cloud 기반 Tableau Server 배포 옵션

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

Alibaba Cloud Elastic Compute Service(ECS) 인스턴스에 Tableau Server를 배포할 수 있습니다. Alibaba Cloud 기반 Tableau Server 배포는 다음을 지원합니다.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Alibaba Cloud ECS 자체 배포</th></tr><tr><td>프로덕션 지원</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>인스턴스 교체 없이 Tableau 업그레이드</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>Linux에서 설치</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>Windows에서 설치</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>스케일업</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>스케일아웃(노드 추가)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>Active Directory 지원</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>BYOL 라이선스</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr></tbody></table>

자체 배포 옵션에 대한 자세한 내용이 아래에 설명되어 있습니다.

- **Alibaba Cloud Elastic Compute Service(ECS) 인스턴스에 자체 배포** – 가장 유연한 배포 옵션이며 Tableau Server를 환경에 맞게 사용자 지정할 수 있습니다.
    
    Tableau Server를 ECS 인스턴스에 자체 배포하는 옵션은 간소화된 구성으로 시작해서 나중에 확장해야 하는 개발, 테스트 및 프로덕션 환경에 권장됩니다.
    
    자체 배포에 대한 자세한 내용은 [Alibaba Cloud 기반 단일 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_single_server.htm)를 참조하십시오. 분산 환경의 배포에 대한 자세한 내용은 [분산 환경의 Alibaba Cloud 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_multiple_server.htm)를 참조하십시오.

Tableau Server의 라이선스 옵션에 대한 자세한 내용은 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm)를 참조하십시오.