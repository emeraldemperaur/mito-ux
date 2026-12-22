/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import '../styles/callToAction.scss';
import MaterialButton from './materialButton';

export interface CallToActionProps {
    version: number;
    heading: string;
    subheading: string;
    content: string;
    imgSrc?: any;
    component?: React.ReactNode;
    routePath: string;
    buttonText: string;
    buttonVersion?: number;
}

const CallToAction = ({
    version,
    heading,
    subheading,
    content,
    imgSrc,
    component,
    routePath,
    buttonText,
    buttonVersion = 1,
}: CallToActionProps) => {

    const textColumn = (
        <div className="cta-column text-column">
            <div className="cta-badge">{heading}</div>
            <h2 className="cta-subheading">{subheading}</h2>
            <p className="cta-content">{content}</p>
            <div className="cta-actions">
                <MaterialButton
                    style={{ marginTop: '24px' }}
                    version={buttonVersion}
                    buttonText={`${buttonText} →`}
                    routePath={routePath}
                />
            </div>
        </div>
    );

    const mediaColumn = (
        <div className="cta-column img-column">
            {component ? (
                <div
                    className="cta-component-wrapper"
                    style={{
                        width: '100%',
                        minWidth: 0,
                        maxWidth: '100%',
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    {component}
                </div>
            ) : (
                <div className="img-glass-wrapper">
                    <img className="cta-img" src={imgSrc} alt={heading} />
                    <div className="img-glow-overlay"></div>
                </div>
            )}
        </div>
    );

    return (
        <div className={`cta-container reveal-on-scroll ${version === 2 ? 'reverse-layout' : ''}`}>
            <div className="cta-card-surface">
                {version === 1 ? (
                    <>
                        {textColumn}
                        {mediaColumn}
                    </>
                ) : (
                    <>
                        {mediaColumn}
                        {textColumn}
                    </>
                )}
            </div>
        </div>
    );
};

export default CallToAction;