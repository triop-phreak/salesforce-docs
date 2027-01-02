---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e7534a95d9464279f140ca1a0bc86277d3d9095f0deb9c36a747ddd1ec15ca5
title: AWS 기반 Tableau Server 배포 옵션
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ee35ee067f116828a7582714e3485d644c8de623b812033fc742f548e08e2f9
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# AWS 기반 Tableau Server 배포 옵션

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

프로비저닝하는 Amazon EC2 인스턴스에 Tableau Server를 자체 배포하거나, AWS 기반 Tableau Server Quick Start에서 AWS CloudFormation 템플릿을 사용하여 Tableau Server를 배포하거나, AWS Marketplace에서 AWS CloudFormation 템플릿을 사용하여 AWS 기반 Tableau Server를 배포할 수 있습니다. 다음 표에는 각 옵션의 차이점이 나와 있습니다.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">AWS 자체 배포</th><th style="text-align: center;">AWS Quick Start</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>프로덕션 지원</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td></tr><tr><td>업그레이드 가능</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>Linux에서 설치</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>Windows에서 설치</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>스케일업</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>스케일아웃(노드 추가)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td></tr><tr><td>Active Directory 지원</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/redx.png" alt="빨간색 X 아이콘입니다."></td></tr><tr><td>BYOL 라이선스</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr><tr><td>최신 버전의 Tableau 지원</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/greencheckmark.png" alt="성공을 나타내는 확인 표시 아이콘입니다."></td></tr></tbody></table>

각 배포 옵션에 대한 자세한 내용이 아래에 설명되어 있습니다.

- **Amazon EC2 인스턴스에 자체 배포** – 가장 유연한 배포 옵션이며 Tableau Server를 환경에 맞게 사용자 지정할 수 있습니다. 시스템을 빠르게 시작하려면 AWS 기반 Tableau Server Quick Start 또는 AWS Marketplace의 Tableau Server(BYOL) 제품군을 대신 사용하십시오.
    
    Tableau Server를 Amazon EC2 인스턴스에 자체 배포하는 옵션은 간소화된 구성으로 시작해서 나중에 스케일업 또는 스케일아웃해야 하는 개발, 테스트 및 프로덕션 환경에 권장됩니다. VM을 바꾸지 않고도 Tableau Server를 업그레이드할 수 있습니다.
    
    자체 배포에 대한 자세한 내용은 [단일 AWS 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_aws_single_server.htm)를 참조하십시오. 분산 환경의 배포에 대한 자세한 내용은 [분산 환경의 AWS 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_aws_multiple_server.htm)를 참조하십시오.
- **AWS 기반 Tableau Server Quick Start** – AWS CloudFormation 템플릿을 사용하여 Microsoft Windows Server, CentOS 또는 Ubuntu Server를 실행하는 독립 실행형 Amazon EC2 인스턴스 또는 독립 실행형 Amazon EC2 인스턴스의 클러스터에 Tableau Server를 설치합니다. 이 배포 전략을 사용하면 빠르게 라이브로 전환하고 전체 비용을 절감할 수 있습니다.
    
    AWS 기반 Tableau Server Quick Start는 간소화된 구성으로 시작해서 나중에 스케일업 또는 스케일아웃해야 하는 개발, 테스트 및 프로덕션 환경에 권장됩니다. 자체 라이선스(BYOL)를 사용하거나 [영업 팀에 문의](https://www.tableau.com/ko-kr/about/contact#contact_sales)하여 제품 키를 확인할 수 있습니다. VM을 바꾸지 않고도 Tableau Server를 업그레이드할 수 있습니다. Quick Start를 사용한 Tableau Server 설치에 대한 자세한 내용은 [Tableau Server on AWS Quick Start](https://aws.amazon.com/quickstart/architecture/tableau-server/)(AWS 기반 Tableau Server Quick Start)를 참조하십시오.
    
    다른 특화된 AWS 기반 Tableau Server Quick Start에 대해서는 다음을 참조하십시오.
    
    - [Cloud Analytics Modernization on AWS Quick Start: End-to-End Cloud Analystics with Tableau Server(AWS의 클라우드 분석 현대화 Quick Start: Tableau Server를 사용한 종합적인 클라우드 분석)](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server on AWS for Healthcare Quick Start: Tableau Server on AWS for HIPAA Workloads(의료 분야를 위한 AWS 기반 Tableau Server Quick Start: HIPAA 작업 부하를 위한 AWS 기반 Tableau Server)](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **AWS Marketplace의 Tableau Server(BYOL)** – 몇 번의 클릭만으로 AWS 기반 Tableau Server(BYOL)의 단일 노드 인스턴스를 설치합니다. 이 솔루션은 시작할 때 Tableau Server를 배포하는 AWS CloudFormation 스크립트를 사용하며, 최신 AWS Quick Starts의 작동 방식과 보다 정확하게 일치하고 일관된 고객 사용자 환경(CX)을 보장합니다.
    
    [영업 팀](https://www.tableau.com/ko-kr/about/contact#contact_sales)에 문의하여 제품 키를 확인하거나 Amazon EC2 인스턴스에서 Tableau Server를 설치하고 실행한 후 Tableau Server 라이선스를 구매하고 연결된 제품 키를 활성화할 수 있습니다. AWS Marketplace에 대한 자세한 내용은 [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5)를 참조하십시오. Tableau Server AWS Marketplace 제품군에는 다음과 같은 제한이 있습니다.
    
    - 단일 컴퓨터의 스케일업(수직 확장)만 지원됩니다.
    - Active Directory는 지원되지 않습니다. 로컬 인증만 지원됩니다. Active Directory 인증이 필요한 경우 [단일 AWS 기반 Tableau Server 자체 배포](https://help.tableau.com/current/server-linux/ko-kr/ts_aws_single_server.htm)를 참조하십시오.
    - 최적화된 특정 유형 및 크기의 Amazon EC2 인스턴스에 배포될 수 있습니다.
    - Windows 및 Linux를 지원합니다.
    - 최신 버전의 Tableau를 지원합니다.
    - VM을 바꾸지 않고도 Tableau Server를 업그레이드합니다.

Tableau Server의 라이선스 옵션에 대한 자세한 내용은 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm)를 참조하십시오.