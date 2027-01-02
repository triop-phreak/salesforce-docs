---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97e92e624115744562dc248237e8d9ae2de7a6a62772ccd65c789f6c0f9ff331
title: Alibaba Cloud 기반 단일 Tableau Server 자체 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/ko-kr/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2ff35f229a35f5f5bd5d9d504ceba302fa942f184c45fdb10e261cb4010048b
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Alibaba Cloud 기반 단일 Tableau Server 자체 배포

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

Alibaba Cloud Elastic Compute Service(ECS) 인스턴스에 Tableau Server를 설치하고 실행할 수 있습니다. ECS 인스턴스에서 Tableau Server를 설치하고 구성하려면 다음 작업을 수행합니다.

## 1단계: VPC 설정

ECS 인스턴스를 시작할 VPC(Virtual Private Cloud)를 만들고 Tableau Server를 설치합니다. 또한 ECS 인스턴스 간의 통신을 용이하게 만드는 가상 스위치(VSwitch)를 만듭니다.

1. [Alibaba Cloud 콘솔](https://account.alibabacloud.com/login/login.htm)(https://account.alibabacloud.com/login/login.htm)에 로그인합니다.
2. Alibaba Cloud 대시보드의 **Networking(네트워킹)**에서 **Virtual Private Cloud(가상 사설 클라우드)**를 클릭합니다.
3. 지역 드롭다운 목록에서 리소스를 만들려는 지역을 선택합니다.
4. **VPC** 콘솔에서 **Create VPC(VPC 만들기)**를 클릭합니다.
5. **Create VPC(VPC 만들기)** 페이지에서 다음을 지정합니다.
    
    1. **Name(이름):** VPC의 이름(최대 128자)을 입력합니다.
    2. **IPv4 CIDR Block(IPv4 CIDR 블록):** 사설 IPv4 CIDR 범위를 선택합니다.
        
        **참고:** VPC를 만든 후에는 IPv4 CIDR 블록을 변경할 수 없습니다.
    3. **Description(설명):** VPC에 대해 알 수 있도록 설명(최대 256자)을 입력합니다.
6. VSwitch에서 다음을 지정합니다.
    
    1. **Name(이름):** 가상 스위치(VSwitch)의 이름(최대 128자)을 입력합니다.
    2. **Zone(영역):** 가용성 영역을 선택합니다.
    3. **IPv4 CIDR Block(IPv4 CIDR 블록):** 사설 IPV4 CIDR 범위를 선택합니다.
    4. **Description(설명):** VSwitch에 대해 알 수 있도록 설명(최대 256자)을 입력합니다.
7. 마쳤으면 선택 내용을 검토한 다음 **OK(확인)**를 클릭합니다.

## 2단계: 보안 그룹 만들기

ECS 인스턴스와 함께 사용할 보안 그룹을 만듭니다. 보안 그룹은 인터넷에서 ECS 인스턴스로의 액세스를 허용하거나 거부하는 가상 방화벽입니다.

1. Alibaba Cloud 대시보드의 **Products & Services(제품 및 서비스)**에서 **Elastic Compute Service**를 클릭합니다.
2. **Elastic Compute Service** 페이지의 Network & Security(네트워크 및 보안)에서 **Security Groups(보안 그룹)**를 클릭합니다.
3. Security Groups(보안 그룹) 페이지에서 Create Security Group(보안 그룹 만들기)을 클릭합니다.
4. **Create Security Group(보안 그룹 만들기)** 페이지에서 다음을 지정합니다.
    
    1. **Template(템플릿):** Web Server Windows(웹 서버 Windows)를 선택합니다.
    2. **Security Group Name(보안 그룹 이름)**: 보안 그룹의 이름(최대 128자)을 입력합니다.
    3. **Description(설명):** 보안 그룹에 대해 알 수 있도록 설명(최대 256자)을 입력합니다.
    4. **Network Type(네트워크 유형):** VPC를 선택합니다.
    5. **VPC:** 앞서 만든 VPC를 선택합니다.
    6. **Tag(태그):** 키/값 쌍을 입력하여 보안 그룹에 태그를 지정하면 나중에 쉽게 검색/필터링할 수 있습니다.
5. **OK(확인)**를 클릭한 다음 Notes(참고) 대화 상자에서 Create Rules Now(지금 규칙 만들기)를 클릭합니다.
6. Ingress(수신) 탭에 나열된 각 포트에 대해 Modify(수정)를 클릭한 다음 Authorization Objects(권한 부여 개체) 필드에서 네트워크의 트래픽만 ECS 인스턴스에 연결할 수 있도록 네트워크에 해당하는 IP 주소 범위를 변경합니다.

## 3단계: ECS 인스턴스 설정

Tableau Server를 설치할 ECS 인스턴스를 만듭니다.

1. Alibaba Cloud 대시보드의 **Products & Services(제품 및 서비스)**에서 **Elastic Compute Service**를 클릭합니다.
2. **Elastic Compute Service** 페이지에서 **Instances(인스턴스)**를 클릭합니다.
3. **Instances(인스턴스)** 페이지에서 Create Instance(인스턴스 만들기)를 클릭합니다.
4. Elastic Compute Service (ECS) 페이지에서 Custom(사용자 지정)을 클릭합니다.
5. Billing Method(청구 방법)에서 Subscription(구독)을 클릭합니다.
6. Region(지역)에서 VPC를 만든 지역 및 가용성 영역을 선택합니다.
7. Instance Type(인스턴스 유형)에서 Current Generation(현재 세대)을 선택하고 X86-Architecture를 선택한 다음 인스턴스 목록에서 ecs.g5.4xlarge를 선택합니다.
    
    **참고:** 일부 인스턴스 유형은 일부 지역에서 사용하지 못할 수 있습니다.
8. Image(이미지)에서 Public Image(공개 이미지)를 선택하고 운영 체제 목록에서 Windows Server와 지원되는 버전 중 하나(예: 2012 R2 Data Center Edition 64bit English Edition)를 선택합니다.
9. Storage(저장소)의 System Disk(시스템 디스크)에서 SSD Cloud Disk(SSD 클라우드 디스크)를 선택한 다음 크기를 50GiB로 설정합니다.
10. Data Disk(데이터 디스크)에서 Add Disk(디스크 추가)를 클릭하고 SSD Cloud Disk(SSD 클라우드 디스크)를 선택한 다음 크기를 100GiB로 설정합니다.
11. Duration(기간)에서 인스턴스를 임대할 기간을 선택하고 Next: Networking(다음: 네트워킹)을 클릭합니다.
12. Network(네트워크)에서 앞서 만든 VPC 및 VSwitch를 선택합니다.
13. Security Group(보안 그룹)에서 앞서 만든 보안 그룹을 선택합니다.
14. Next: System Configurations(다음: 시스템 구성)를 클릭하고 관리자 암호 및 인스턴스 이름을 지정합니다.
15. Next: Grouping(다음: 그룹화)을 클릭하고 태그 또는 배포 집합을 지정한 후 Next: Preview(다음: 미리 보기)를 클릭합니다.
16. 선택 내용을 검토하고 Terms of Service(서비스 약관)를 검토한 후 **Create Order(주문 만들기)**를 클릭합니다.

## 4단계: ECS 인스턴스에 연결

ECS 인스턴스를 만든 후에는 인스턴스에 연결하고 Tableau Server를 설치할 준비를 해야 합니다. ECS 인스턴스에 연결하는 방법에 대한 자세한 내용은 Alibaba 웹 사이트에서 [인스턴스에 연결(영문)](https://www.alibabacloud.com/help/doc-detail/71529.htm)을 참조하십시오.

1. Alibaba Cloud 대시보드의 **Products & Services(제품 및 서비스)**에서 **Elastic Compute Service**를 클릭합니다.
2. **Elastic Compute Service** 페이지에서 **Instances(인스턴스)**를 클릭합니다.
3. 인스턴스 목록에서 인스턴스를 선택한 다음 **Connect(연결)**를 클릭합니다.
4. 메시지가 표시되면 VNC 암호를 입력합니다.
5. Microsoft Windows 로그인 이름 및 암호를 입력하고 Enter 키를 누릅니다.

## 5단계: ECS 인스턴스에 Tableau Server 설치

ECS 인스턴스에 Tableau Server를 설치하는 작업은 다른 모든 서버에 설치하는 작업과 유사합니다.

1. 다음 중 하나를 수행하여 Tableau Server 설치 프로그램을 VM에 복사합니다.
    
    - **설치 프로그램 직접 다운로드**. VM에 로그인한 상태에서 브라우저를 열고 [Tableau Server 다운로드 페이지](http://www.tableau.com/ko-kr/products/server/download)로 이동한 다음 64비트 버전의 Tableau Server를 다운로드합니다.
        
        **참고:** Windows Server에서 기본적으로 사용되는 강화된 보안 구성은 Internet Explorer의 인터넷 영역을 항상 높음으로 설정하며 이 영역에 대한 설정은 변경할 수 없습니다. 따라서 Internet Explorer를 사용하여 공개 사이트로 이동할 때에는 이러한 사이트를 신뢰할 수 있는 사이트 목록에 추가해야 합니다.
    - **VM에 설치 프로그램 복사**. Tableau Server 설치 프로그램의 복사본이 컴퓨터에 있는 경우 이 복사본을 VM에 복사합니다. VM에 설치 프로그램을 배치할 폴더를 만듭니다. 컴퓨터에서 Tableau Server 설치 프로그램 파일(예: TableauServer-64bit-10.5.exe)을 인스턴스에 업로드합니다.
2. VM에서 Tableau Server 설치 프로그램을 실행하여 서버 설치 프로세스를 시작합니다. 설치 프로세스는 다른 모든 서버에서와 같은 방식으로 작동합니다. 자세한 내용은 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server/ko-kr/install_config_top.htm)을 참조하십시오.

## 6단계: 원격 브라우저에서 Tableau Server 액세스

Tableau Server를 설치한 Alibaba Cloud ECS 인스턴스에 사용자가 액세스할 수 있는지 확인합니다.

1. Elastic Compute Services 콘솔에서 **Instances(인스턴스)**를 클릭하고 목록에서 인스턴스를 선택한 다음 외부 IP 주소를 찾습니다.
2. 인스턴스가 아닌 다른 컴퓨터에서 브라우저를 엽니다.
3. 브라우저에서 인스턴스를 설치한 Tableau Server의 외부 IP 주소를 입력합니다. 예를 들어 `http://13.64.47.61`입니다.
4. 설치 프로세스의 끝에서 만든 관리자 사용자의 자격 증명을 사용하여 로그인합니다. 로그인하면 Tableau Server 콘텐츠 페이지가 표시됩니다.

## 7단계: ECS 인스턴스의 Tableau Server에 데이터 게시

ECS 인스턴스에 Tableau Server를 설치한 후에는 조직의 사용자가 서버에 통합 문서 및 데이터 원본을 게시할 수 있습니다. 프로세스는 사용자가 ECS 인스턴스에서 실행되는 서버에 로그인해야 한다는 점을 제외하면 Tableau Server를 온프레미스에 설치한 경우와 동일합니다.

사용자 게시를 허용하기 전에 Tableau Server에서 게시자 사이트 역할을 사용하여 각 사용자를 만들고 게시자 권한을 사용자에게 할당해야 합니다. 자세한 내용은 [Tableau Server에 사용자 추가](https://help.tableau.com/current/server/ko-kr/users_add.htm)를 참조하십시오.

Tableau Server에 통합 문서 및 데이터 원본을 게시하려는 사용자는 할당된 자격 증명을 사용하여 클라우드 서버 IP 주소로 서버에 로그인해야 합니다. 자세한 내용은 [Tableau Server에 통합 문서를 게시하는 방법](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm)을 참조하십시오.

## 8단계: Tableau Server 라이선스 관리

Alibaba Cloud 콘솔 또는 인스턴스 내부 자체에서 ECS 인스턴스를 종료하는 경우 Tableau Server 라이선스를 관리할 필요가 없습니다. ECS 콘솔을 사용하여 [인스턴스를 중지](https://www.alibabacloud.com/help/doc-detail/25441.htm)하는 경우 인스턴스 요금이 계속해서 발생할 수 있습니다.

인스턴스를 삭제하면 외부 저장소를 포함한 모든 리소스 할당이 취소됩니다. 인스턴스가 더 이상 필요하지 않은 경우 인스턴스를 삭제해야 할 수 있습니다. 인스턴스를 종료하고 삭제하기 전에는 항상 Tableau Server 라이선스를 비활성화하십시오.

인스턴스를 삭제하기 전에 다음을 수행하십시오.

1. 인스턴스에 로그인합니다.
2. Tableau Server의 백업을 만든 다음 인스턴스를 더 이상 사용할 수 없게 된 후 액세스할 수 있는 다른 위치(예: [Alibaba Cloud Object Storage Service](https://www.alibabacloud.com/help/doc-detail/31817.htm))에 `.tsbak` 파일을 복사합니다. 자세한 내용은 [Tableau Server의 전체 백업 및 복원 수행](https://help.tableau.com/current/server/ko-kr/backup_restore.htm)을 참조하십시오.
3. [tsm licenses deactivate](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm#TSMDeactivate) 명령을 사용하여 Tableau Server 제품 키를 비활성화합니다. 이제 VM을 종료하고 삭제할 수 있습니다.