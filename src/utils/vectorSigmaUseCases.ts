export type VectorSigmaUseCaseId =
    | 'uav-robotics'
    | 'airflow'
    | 'n8n'
    | 'uipath'
    | 'formstack'
    | 'notion';

export interface VectorSigmaQueryOption {
    optionid: number;
    optionvalue: string;
    text: string;
}

export interface VectorSigmaQueryDefinition {
    queryId: number;
    inputType: string;
    inputAlias: string;
    inputLabel: string;
    inputPlaceholder?: string;
    newRow?: boolean;
    inputWidth: number;
    isRequired?: boolean;
    isHinted?: boolean;
    hintText?: string;
    errorText?: string;
    minValue?: number;
    maxValue?: number;
    stepValue?: number;
    defaultValue?: string | number | boolean;
    triggerValue?: boolean | string | number;
    toggledInput?: VectorSigmaQueryDefinition;
    inputOptions?: VectorSigmaQueryOption[];
    queryResponse?: unknown;
}

export interface VectorSigmaSectionDefinition {
    sectionId: string;
    title: string;
    subtitle?: string;
    icon?: string;
    queries: VectorSigmaQueryDefinition[];
}

export interface VectorSigmaXFormSchema {
    uuid: string;
    name: string;
    logo?: string;
    brandColor: string;
    logoPosition: 'left' | 'right' | 'center';
    model: VectorSigmaSectionDefinition[];
}

export interface VectorSigmaUseCaseConfig {
    id: VectorSigmaUseCaseId;
    label: string;
    shortLabel: string;
    protocolBadge: string;
    logoImg: string;
    brandColor: string;
    appBannerTitle: string;
    appBannerSubtitle: string;
    endpointUrl: string;
    summary: string;
    cliCommand: string;
    schema: VectorSigmaXFormSchema;
    codeSnippet: string;
}

const svgUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const getUavLogoUri = (darkMode: boolean) =>
    svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  <g transform="translate(300,300)">
    <path fill="${darkMode ? '#ffffff' : '#000000'}" d="M120,-157.6C152.7,-141.5,174.3,-102.6,194.8,-58.8C215.3,-14.9,234.6,33.8,228.4,80.8C222.2,127.8,190.4,173.1,148.1,184C105.8,195,52.9,171.5,-2.4,174.8C-57.8,178.2,-115.6,208.4,-137.5,190.9C-159.3,173.3,-145.3,108,-153,56.3C-160.7,4.6,-190.2,-33.4,-178.3,-54.2C-166.4,-75.1,-113.2,-78.8,-76.6,-93.6C-40,-108.3,-20,-134.2,11.9,-150.5C43.7,-166.8,87.4,-173.6,120,-157.6Z" />
  </g>
</svg>`
    );

export const INTEGRATION_LOGOS: Record<VectorSigmaUseCaseId, string> = {
    'uav-robotics': getUavLogoUri(false),
    airflow: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#0B192C"/><path d="M18 18L18 5c5 0 8 4 8 8l-8 5z" fill="#017CEE"/><path d="M18 18l13 0c0 5-4 8-8 8l-5-8z" fill="#00C7D4"/><path d="M18 18l0 13c-5 0-8-4-8-8l8-5z" fill="#00AD46"/><path d="M18 18L5 18c0-5 4-8 8-8l5 8z" fill="#E43921"/><circle cx="18" cy="18" r="2.6" fill="#fff"/></svg>`
    ),
    n8n: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#EA4B71"/><circle cx="9" cy="18" r="3.2" fill="#fff"/><circle cx="19" cy="12" r="3.2" fill="#fff"/><circle cx="19" cy="24" r="3.2" fill="#fff"/><circle cx="28" cy="12" r="3.2" fill="#fff"/><path d="M12 17l4.5-4M12 19l4.5 4M22.2 12h2.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`
    ),
    uipath: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#FA4616"/><path d="M10 11v9a4.5 4.5 0 0 0 9 0v-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><line x1="25" y1="15" x2="25" y2="24.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="10.5" r="1.9" fill="#fff"/></svg>`
    ),
    formstack: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#21B573"/><rect x="8" y="9" width="20" height="4" rx="2" fill="#fff"/><rect x="8" y="16" width="15" height="4" rx="2" fill="#fff"/><rect x="8" y="23" width="10" height="4" rx="2" fill="#E2FCEB"/></svg>`
    ),
    notion: svgUri(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/><rect x="6" y="6" width="24" height="24" rx="4" fill="none" stroke="#0f172a" stroke-width="2.2"/><path d="M12.5 24V12l11 12V12" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    ),
};

const opts = (pairs: Array<[string, string]>): VectorSigmaQueryOption[] =>
    pairs.map(([optionvalue, text], i) => ({ optionid: i + 1, optionvalue, text }));

const uavTeleopSchema: VectorSigmaXFormSchema = {
    uuid: 'c91f4a12-7e4b-4d9a-9c21-18f40b9a2e11',
    name: 'Aegis UAV Teleoperation Flight Deck',
    logo: INTEGRATION_LOGOS['uav-robotics'],
    brandColor: '#0284C7',
    logoPosition: 'right',
    model: [
        {
            sectionId: 'airframe-telemetry-binding',
            title: 'Airframe & Command Link',
            icon: 'rocket',
            queries: [
                {
                    queryId: 101,
                    inputType: 'text-input',
                    inputAlias: 'airframeCallsign',
                    inputLabel: 'UAV Airframe Callsign',
                    inputPlaceholder: 'e.g. VANGUARD-VTOL-04',
                    inputWidth: 6,
                    isRequired: true,
                    isHinted: true,
                    hintText: 'Binds ROS2 DDS topic namespace for command & telemetry.',
                },
                {
                    queryId: 102,
                    inputType: 'dropdown-input',
                    inputAlias: 'commandLink',
                    inputLabel: 'Primary Telemetry Transport',
                    inputPlaceholder: 'Select link transport',
                    inputWidth: 6,
                    isRequired: true,
                    inputOptions: opts([
                        ['5g-urllc', '5G URLLC (<15ms)'],
                        ['starlink-leo', 'Starlink LEO SatCom'],
                        ['rf-mesh-900', '900MHz Tactical RF Mesh'],
                    ]),
                },
                {
                    queryId: 103,
                    inputType: 'slider-input',
                    inputAlias: 'altitudeCeilingMeters',
                    inputLabel: 'Geofence Altitude Ceiling (Meters AGL)',
                    newRow: true,
                    inputWidth: 12,
                    isRequired: true,
                    minValue: 20,
                    maxValue: 400,
                    stepValue: 10,
                    defaultValue: 120,
                },
            ],
        },
        {
            sectionId: 'autonomous-failsafe-section',
            title: 'Failsafe & Sensor Payloads',
            icon: 'mixervertical',
            queries: [
                {
                    queryId: 104,
                    inputType: 'conditional-toggle',
                    inputAlias: 'enableAutoRth',
                    inputLabel: 'Enable Packet-Loss Return-to-Home (RTH)?',
                    inputWidth: 6,
                    triggerValue: true,
                    defaultValue: true,
                    toggledInput: {
                        queryId: 105,
                        inputType: 'dropdown-input',
                        inputAlias: 'rallyPadId',
                        inputLabel: 'Fallback Recovery Pad',
                        inputWidth: 6,
                        defaultValue: 'PAD-ALPHA',
                        inputOptions: opts([
                            ['PAD-ALPHA', 'Vertiport Alpha (Home)'],
                            ['PAD-BRAVO', 'Mobile Dock Bravo'],
                        ]),
                    },
                },
                {
                    queryId: 106,
                    inputType: 'selectmultiple-input',
                    inputAlias: 'activePayloads',
                    inputLabel: 'Active Gimbal & Sensor Streams',
                    newRow: true,
                    inputWidth: 12,
                    inputOptions: opts([
                        ['lidar', '3D LiDAR PointCloud'],
                        ['flir', 'Radiometric Thermal FLIR'],
                        ['eoir', '4K EO/IR Optical Zoom'],
                    ]),
                },
            ],
        },
    ],
};

const airflowDagSchema: VectorSigmaXFormSchema = {
    uuid: '52b7d8e0-19c4-4a31-8b77-61c0a32f9d04',
    name: 'Apache Airflow DAG Run Dispatcher',
    logo: INTEGRATION_LOGOS.airflow,
    brandColor: '#017CEE',
    logoPosition: 'right',
    model: [
        {
            sectionId: 'airflow-dag-config',
            title: 'DAG Execution Parameters',
            icon: 'calendar',
            queries: [
                {
                    queryId: 201,
                    inputType: 'dropdown-input',
                    inputAlias: 'dagId',
                    inputLabel: 'Target Production DAG',
                    inputPlaceholder: 'Select registered DAG',
                    inputWidth: 6,
                    isRequired: true,
                    inputOptions: opts([
                        ['rag_vector_reindex_v4', 'rag_vector_reindex_v4'],
                        ['snowflake_finops_rollup', 'snowflake_finops_rollup'],
                        ['pii_redaction_compactor', 'pii_redaction_compactor'],
                    ]),
                },
                {
                    queryId: 202,
                    inputType: 'datetimepicker-input',
                    inputAlias: 'logicalDate',
                    inputLabel: 'Logical Execution Date',
                    inputPlaceholder: 'Select logical timestamp',
                    inputWidth: 6,
                    isRequired: true,
                },
                {
                    queryId: 203,
                    inputType: 'slider-input',
                    inputAlias: 'maxActiveTasks',
                    inputLabel: 'Worker Pool Concurrency Slots',
                    newRow: true,
                    inputWidth: 12,
                    isRequired: true,
                    minValue: 1,
                    maxValue: 32,
                    stepValue: 1,
                    defaultValue: 8,
                },
            ],
        },
        {
            sectionId: 'airflow-backfill-governance',
            title: 'Backfill & Queue Routing',
            icon: 'mixervertical',
            queries: [
                {
                    queryId: 204,
                    inputType: 'conditional-toggle',
                    inputAlias: 'clearDownstreamTasks',
                    inputLabel: 'Recompute Downstream Partitions?',
                    inputWidth: 6,
                    triggerValue: true,
                    defaultValue: true,
                    toggledInput: {
                        queryId: 205,
                        inputType: 'dropdown-input',
                        inputAlias: 'executorQueue',
                        inputLabel: 'Target Worker Queue',
                        inputWidth: 6,
                        defaultValue: 'gpu-embeddings',
                        inputOptions: opts([
                            ['gpu-embeddings', 'gpu-embeddings'],
                            ['high-mem-etl', 'high-mem-etl'],
                        ]),
                    },
                },
            ],
        },
    ],
};

const n8nReservationSchema: VectorSigmaXFormSchema = {
    uuid: '8344e117-2d01-4070-b279-b4bae1cad36c',
    name: 'N8N Reservation Booking',
    logo: INTEGRATION_LOGOS.n8n,
    brandColor: '#800020',
    logoPosition: 'right',
    model: [
        {
            sectionId: 'guest-info-section',
            title: 'Guest Information',
            icon: 'user',
            queries: [
                {
                    queryId: 1,
                    inputType: 'text-input',
                    inputAlias: 'guestName',
                    inputLabel: 'Guest Name',
                    inputPlaceholder: "Enter reservation holder's name",
                    inputWidth: 6,
                    isRequired: true,
                    isHinted: true,
                    hintText: 'Used by the AI Voice Agent during confirmation.',
                },
                {
                    queryId: 2,
                    inputType: 'phone-input',
                    inputAlias: 'guestPhone',
                    inputLabel: 'Phone Number (AI Confirmation)',
                    inputPlaceholder: 'Enter Phone Number',
                    inputWidth: 6,
                    isRequired: true,
                },
                {
                    queryId: 3,
                    inputType: 'creditcard-input',
                    inputAlias: 'userCreditCard',
                    inputLabel: 'Credit Card (No-Show Protection)',
                    newRow: true,
                    inputWidth: 12,
                    isRequired: true,
                },
            ],
        },
        {
            sectionId: 'reservation-details-section',
            title: 'Reservation Details',
            icon: 'calendar',
            queries: [
                {
                    queryId: 5,
                    inputType: 'datetimepicker-input',
                    inputAlias: 'reservationDateTime',
                    inputLabel: 'Reservation Date & Time',
                    inputWidth: 5,
                    isRequired: true,
                },
                {
                    queryId: 6,
                    inputType: 'slider-input',
                    inputAlias: 'numberOfGuests',
                    inputLabel: 'Number of Guests',
                    inputWidth: 7,
                    isRequired: true,
                    minValue: 1,
                    maxValue: 20,
                    stepValue: 1,
                    defaultValue: 2,
                },
                {
                    queryId: 7,
                    inputType: 'radiogroup-input',
                    inputAlias: 'seatingPreference',
                    inputLabel: 'Seating Preference',
                    newRow: true,
                    inputWidth: 6,
                    isRequired: true,
                    inputOptions: opts([
                        ['Indoor', 'Standard Indoor'],
                        ['Patio', 'Outdoor Patio'],
                        ['Bar', 'Bar Seating'],
                    ]),
                },
                {
                    queryId: 8,
                    inputType: 'dropdown-input',
                    inputAlias: 'specialOccasion',
                    inputLabel: 'Special Occasion',
                    inputWidth: 6,
                    inputOptions: opts([
                        ['None', 'Just dining out'],
                        ['Birthday', 'Birthday'],
                        ['Anniversary', 'Anniversary'],
                        ['Business', 'Business Dinner'],
                    ]),
                },
            ],
        },
        {
            sectionId: 'ai-agent-preferences',
            title: 'AI Voice Agent Configuration',
            icon: 'mixervertical',
            queries: [
                {
                    queryId: 9,
                    inputType: 'conditional-toggle',
                    inputAlias: 'enableVoiceCall',
                    inputLabel: 'Receive AI Voice Call Confirmation?',
                    inputWidth: 6,
                    triggerValue: true,
                    defaultValue: true,
                    toggledInput: {
                        queryId: 10,
                        inputType: 'dropdown-input',
                        inputAlias: 'aiAgentLanguage',
                        inputLabel: 'Preferred AI Agent Language',
                        inputWidth: 6,
                        defaultValue: 'en-US',
                        inputOptions: opts([
                            ['en-US', 'English (US)'],
                            ['fr-FR', 'French'],
                            ['es-ES', 'Spanish'],
                        ]),
                    },
                },
                {
                    queryId: 11,
                    inputType: 'selectmultiple-input',
                    inputAlias: 'dietaryRestrictions',
                    inputLabel: 'Dietary Restrictions & Allergies',
                    newRow: true,
                    inputWidth: 12,
                    inputOptions: opts([
                        ['Vegetarian', 'Vegetarian'],
                        ['Vegan', 'Vegan'],
                        ['Gluten-Free', 'Gluten-Free'],
                        ['Nut Allergy', 'Nut Allergy'],
                    ]),
                },
            ],
        },
    ],
};

const uipathOrchestratorSchema: VectorSigmaXFormSchema = {
    uuid: '7a90e2d1-3f88-4c15-9e52-841c2d00f3a9',
    name: 'UiPath Orchestrator Queue Dispatcher',
    logo: INTEGRATION_LOGOS.uipath,
    brandColor: '#FA4616',
    logoPosition: 'right',
    model: [
        {
            sectionId: 'uipath-queue-allocation',
            title: 'Unattended Robot & Queue Payload',
            icon: 'user',
            queries: [
                {
                    queryId: 301,
                    inputType: 'text-input',
                    inputAlias: 'referenceKey',
                    inputLabel: 'Idempotent Transaction Reference',
                    inputPlaceholder: 'e.g. INV-2026-88412',
                    inputWidth: 6,
                    isRequired: true,
                },
                {
                    queryId: 302,
                    inputType: 'dropdown-input',
                    inputAlias: 'queueName',
                    inputLabel: 'Orchestrator Queue Name',
                    inputWidth: 6,
                    isRequired: true,
                    inputOptions: opts([
                        ['SAP_Invoice_Reconcile', 'SAP_Invoice_Reconcile'],
                        ['KYC_Sanctions_Sweep', 'KYC_Sanctions_Sweep'],
                        ['Claims_Adjudication_Bot', 'Claims_Adjudication_Bot'],
                    ]),
                },
                {
                    queryId: 303,
                    inputType: 'radiogroup-input',
                    inputAlias: 'priority',
                    inputLabel: 'SLA Execution Priority',
                    newRow: true,
                    inputWidth: 12,
                    isRequired: true,
                    inputOptions: opts([
                        ['High', 'High (Immediate Preempt)'],
                        ['Normal', 'Normal (Standard SLA)'],
                        ['Low', 'Low (Off-Peak Batch)'],
                    ]),
                },
            ],
        },
        {
            sectionId: 'uipath-action-center',
            title: 'Action Center HITL Escalation',
            icon: 'mixervertical',
            queries: [
                {
                    queryId: 304,
                    inputType: 'conditional-toggle',
                    inputAlias: 'routeToActionCenter',
                    inputLabel: 'Escalate Low-Confidence OCR to Action Center?',
                    inputWidth: 6,
                    triggerValue: true,
                    defaultValue: true,
                    toggledInput: {
                        queryId: 305,
                        inputType: 'dropdown-input',
                        inputAlias: 'reviewerCatalog',
                        inputLabel: 'Assigned Reviewer Group',
                        inputWidth: 6,
                        defaultValue: 'FinOps-L2',
                        inputOptions: opts([
                            ['FinOps-L2', 'FinOps L2 Auditors'],
                            ['Compliance-Desk', 'Compliance Legal Desk'],
                        ]),
                    },
                },
            ],
        },
    ],
};

const formstackIntakeSchema: VectorSigmaXFormSchema = {
    uuid: 'e14a9b02-6c77-4f10-8a19-9d023f5c4b88',
    name: 'Formstack Enterprise KYC Intake',
    logo: INTEGRATION_LOGOS.formstack,
    brandColor: '#21B573',
    logoPosition: 'right',
    model: [
        {
            sectionId: 'formstack-entity-profile',
            title: 'Regulated Entity & Filing Metadata',
            icon: 'user',
            queries: [
                {
                    queryId: 401,
                    inputType: 'text-input',
                    inputAlias: 'legalEntityName',
                    inputLabel: 'Registered Legal Entity Name',
                    inputPlaceholder: 'Enter full corporate title',
                    inputWidth: 6,
                    isRequired: true,
                },
                {
                    queryId: 402,
                    inputType: 'phone-input',
                    inputAlias: 'complianceOfficerPhone',
                    inputLabel: 'Compliance Officer Direct Line',
                    inputWidth: 6,
                    isRequired: true,
                },
                {
                    queryId: 403,
                    inputType: 'radiogroup-input',
                    inputAlias: 'regulatoryTier',
                    inputLabel: 'Regulatory Attestation Framework',
                    newRow: true,
                    inputWidth: 12,
                    isRequired: true,
                    inputOptions: opts([
                        ['SOC2-Type-II', 'SOC 2 Type II'],
                        ['HIPAA-BAA', 'HIPAA BAA Vault'],
                        ['ISO-27001', 'ISO/IEC 27001'],
                    ]),
                },
            ],
        },
        {
            sectionId: 'formstack-doc-merge',
            title: 'Encrypted Submission & Sign Merge',
            icon: 'calendar',
            queries: [
                {
                    queryId: 404,
                    inputType: 'conditional-toggle',
                    inputAlias: 'autoGenerateDpa',
                    inputLabel: 'Trigger Formstack Sign DPA Execution?',
                    inputWidth: 6,
                    triggerValue: true,
                    defaultValue: true,
                    toggledInput: {
                        queryId: 405,
                        inputType: 'dropdown-input',
                        inputAlias: 'archiveVault',
                        inputLabel: 'Signed Archive Destination',
                        inputWidth: 6,
                        defaultValue: 's3-worm-ledger',
                        inputOptions: opts([
                            ['s3-worm-ledger', 'AWS S3 ObjectLock WORM'],
                            ['salesforce-account', 'Salesforce Account Record'],
                        ]),
                    },
                },
            ],
        },
    ],
};

const notionDatabaseSchema: VectorSigmaXFormSchema = {
    uuid: '3d88c1a4-902e-47d1-b219-45a89c0e71f2',
    name: 'Notion Architecture RFC & Sprint Sync',
    logo: INTEGRATION_LOGOS.notion,
    brandColor: '#1E293B',
    logoPosition: 'right',
    model: [
        {
            sectionId: 'notion-page-properties',
            title: 'Database Page Properties',
            icon: 'user',
            queries: [
                {
                    queryId: 501,
                    inputType: 'text-input',
                    inputAlias: 'rfcTitle',
                    inputLabel: 'Architecture Proposal Title',
                    inputPlaceholder: 'e.g. RFC-042: Zero-Trust MCP Gateway',
                    inputWidth: 6,
                    isRequired: true,
                },
                {
                    queryId: 502,
                    inputType: 'dropdown-input',
                    inputAlias: 'engineeringPod',
                    inputLabel: 'Owning Engineering Pod',
                    inputWidth: 6,
                    isRequired: true,
                    inputOptions: opts([
                        ['Core-UI-Systems', 'Core UI Systems'],
                        ['Agentic-Platform', 'Agentic Platform'],
                        ['SecOps-Infra', 'SecOps Infrastructure'],
                    ]),
                },
                {
                    queryId: 503,
                    inputType: 'slider-input',
                    inputAlias: 'storyPoints',
                    inputLabel: 'Sprint Capacity Weight (Points)',
                    newRow: true,
                    inputWidth: 12,
                    isRequired: true,
                    minValue: 1,
                    maxValue: 21,
                    stepValue: 1,
                    defaultValue: 5,
                },
            ],
        },
        {
            sectionId: 'notion-relations-tags',
            title: 'Multi-Select Taxonomy & Rollups',
            icon: 'mixervertical',
            queries: [
                {
                    queryId: 504,
                    inputType: 'selectmultiple-input',
                    inputAlias: 'domainTags',
                    inputLabel: 'Notion Multi-Select Tags',
                    inputWidth: 12,
                    inputOptions: opts([
                        ['AST-Verified', 'AST-Verified'],
                        ['Breaking-Change', 'Breaking-Change'],
                        ['WCAG-2.2-AA', 'WCAG-2.2-AA'],
                        ['Zero-Trust', 'Zero-Trust'],
                    ]),
                },
            ],
        },
    ],
};

const buildMitoVectorSigmaSnippet = (
    componentName: string,
    brandHex: string,
    endpoint: string,
    payloadKey: string
) => `import React, { useMemo } from 'react';
import { VectorSigma } from '@emeraldemperaur/mito-ui';
import { ${payloadKey}Schema } from './schemas/${payloadKey}.schema';

export const ${componentName} = () => {
  const builder = useMemo(() => new VectorSigma(${payloadKey}Schema), []);

  return builder.transform({
    displayMode: 'codex',
    design: 'skeuomorphic',
    brandColor: '${brandHex}',
    stepButtonColor: '${brandHex}',
    stepButtonTextColor: '#ffffff',
    logoPosition: 'right',
    readOnlyMode: false,
    onSubmit: async (values, actions, instance) => {
      const hydrated = instance.getxForm();
      const durationSec = ((instance.timeSubmitted || Date.now()) - instance.timeCreated) / 1000;

      await fetch('${endpoint}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemaUuid: hydrated.uuid,
          completedInSeconds: durationSec,
          ${payloadKey}: values,
        }),
      });

      actions.setSubmitting(false);
      actions.resetForm();
    },
  });
};`;

export const VECTOR_SIGMA_USE_CASES: VectorSigmaUseCaseConfig[] = [
    {
        id: 'uav-robotics',
        label: 'UAV / Teleoperation',
        shortLabel: 'UAV Robotics',
        protocolBadge: 'ROS2 • WebRTC',
        logoImg: INTEGRATION_LOGOS['uav-robotics'],
        brandColor: '#0284C7',
        appBannerTitle: 'MekaGodzilla Teleoperation Flight Deck',
        appBannerSubtitle: 'Validate geofence ceilings, SatCom/5G links, and RTH failsafes prior to mission arm.',
        endpointUrl: 'https://teleop-gateway.internal/api/ros2/mission-dispatch',
        summary:
            'Enforces deterministic pre-flight bounds (AGL altitude sliders, link redundancy, and conditional RTH rally pads) before publishing typed mission payloads to ROS2 / MAVLink gateways.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature UavMissionDeck --design skeuomorphic',
        schema: uavTeleopSchema,
        codeSnippet: buildMitoVectorSigmaSnippet(
            'UavTeleopFlightDeck',
            '#0284C7',
            'https://teleop-gateway.internal/api/ros2/mission-dispatch',
            'telemetryConfig'
        ),
    },
    {
        id: 'airflow',
        label: 'Apache Airflow',
        shortLabel: 'Airflow',
        protocolBadge: 'REST API v1',
        logoImg: INTEGRATION_LOGOS.airflow,
        brandColor: '#017CEE',
        appBannerTitle: 'Apache Airflow DAG Run & Backfill Dispatcher',
        appBannerSubtitle: 'Trigger parameterized DAG runs with validated logical timestamps and concurrency caps.',
        endpointUrl: 'https://airflow.yourdomain.com/api/v1/dags/rag_vector_reindex_v4/dagRuns',
        summary:
            'Prevents malformed conf JSON in manual DAG triggers by validating logical execution windows, worker pool concurrency caps, and conditional backfill queues.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature AirflowDagTrigger --design skeuomorphic',
        schema: airflowDagSchema,
        codeSnippet: buildMitoVectorSigmaSnippet(
            'AirflowDagDispatcher',
            '#017CEE',
            'https://airflow.yourdomain.com/api/v1/dags/rag_vector_reindex_v4/dagRuns',
            'dagRunConf'
        ),
    },
    {
        id: 'n8n',
        label: 'n8n Automation',
        shortLabel: 'n8n',
        protocolBadge: 'Webhook Trigger',
        logoImg: INTEGRATION_LOGOS.n8n,
        brandColor: '#800020',
        appBannerTitle: "Côte d'Azur Restaurant Reservation System",
        appBannerSubtitle: 'Make a reservation. Help us deliver an unforgettable dining experience.',
        endpointUrl: 'https://your-n8n-instance.com/webhook/reservation-booking',
        summary:
            'Streams multi-section guest profiles, no-show card holds, and conditional AI Voice Agent language routing directly into n8n webhook nodes.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature N8nReservationFlow --design skeuomorphic',
        schema: n8nReservationSchema,
        codeSnippet: buildMitoVectorSigmaSnippet(
            'N8NReservationShowcase',
            '#800020',
            'https://your-n8n-instance.com/webhook/reservation-booking',
            'guestData'
        ),
    },
    {
        id: 'uipath',
        label: 'UiPath Orchestrator',
        shortLabel: 'UiPath RPA',
        protocolBadge: 'OData Queue API',
        logoImg: INTEGRATION_LOGOS.uipath,
        brandColor: '#FA4616',
        appBannerTitle: 'UiPath Unattended RPA Queue Dispatcher',
        appBannerSubtitle: 'Enqueue deduplicated SpecificContent payloads with Action Center HITL escalation rules.',
        endpointUrl: 'https://cloud.uipath.com/org/tenant/orchestrator_/odata/Queues/UiPathODataSvc.AddQueueItem',
        summary:
            'Packages validated operator inputs into UiPath SpecificContent envelopes with idempotent Reference keys, SLA priorities, and Action Center human escalation routing.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature UiPathQueueIntake --design skeuomorphic',
        schema: uipathOrchestratorSchema,
        codeSnippet: buildMitoVectorSigmaSnippet(
            'UiPathQueueDispatcher',
            '#FA4616',
            'https://cloud.uipath.com/org/tenant/orchestrator_/odata/Queues/UiPathODataSvc.AddQueueItem',
            'itemData'
        ),
    },
    {
        id: 'formstack',
        label: 'Formstack API',
        shortLabel: 'Formstack',
        protocolBadge: 'REST v2 + Sign',
        logoImg: INTEGRATION_LOGOS.formstack,
        brandColor: '#21B573',
        appBannerTitle: 'Formstack Enterprise KYC & DPA Routing',
        appBannerSubtitle: 'Capture regulated entity attestations and trigger automated Formstack Documents & Sign packets.',
        endpointUrl: 'https://www.formstack.com/api/v2/form/5819204/submission.json',
        summary:
            'Replaces generic embedded iframes with brand-native multi-step intake wizards that submit typed field payloads to Formstack REST v2 and WORM compliance vaults.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature FormstackKycWizard --design skeuomorphic',
        schema: formstackIntakeSchema,
        codeSnippet: buildMitoVectorSigmaSnippet(
            'FormstackKycIntake',
            '#21B573',
            'https://www.formstack.com/api/v2/form/5819204/submission.json',
            'submissionFields'
        ),
    },
    {
        id: 'notion',
        label: 'Notion API',
        shortLabel: 'Notion DB',
        protocolBadge: 'Pages API v1',
        logoImg: INTEGRATION_LOGOS.notion,
        brandColor: '#1E293B',
        appBannerTitle: 'Notion Architecture RFC & Sprint Database Sync',
        appBannerSubtitle: 'Create structured Notion database pages with validated select, number, and multi_select properties.',
        endpointUrl: '/api/integrations/notion/pages',
        summary:
            'Maps xForm queries cleanly onto Notion database property schemas (title, select, number, and multi_select) via a zero-trust BFF proxy.',
        cliCommand:
            'npx @emeraldemperaur/mito-ui vectorsigma --mode schema --display codex --feature NotionRfcPortal --design skeuomorphic',
        schema: notionDatabaseSchema,
        codeSnippet: buildMitoVectorSigmaSnippet(
            'NotionRfcIntake',
            '#1E293B',
            '/api/integrations/notion/pages',
            'properties'
        ),
    },
];