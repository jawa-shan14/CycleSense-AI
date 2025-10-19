import React from 'react';

type TabName = 'Overview' | 'Track' | 'Recommended for Today' | 'Insights';

interface TabsProps {
    activeTab: TabName;
    setActiveTab: (tab: TabName) => void;
    isRecommendationReady: boolean;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab, isRecommendationReady }) => {
    const tabs: { name: TabName, disabled?: boolean }[] = [
        { name: 'Overview' },
        { name: 'Track' },
        { name: 'Recommended for Today', disabled: !isRecommendationReady },
        { name: 'Insights' }
    ];

    return (
        <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                {tabs.map((tab) => (
                    <button
                        key={tab.name}
                        onClick={() => !tab.disabled && setActiveTab(tab.name)}
                        disabled={tab.disabled}
                        className={`
                            whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm
                            ${activeTab === tab.name
                                ? 'border-brand-primary text-brand-primary'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }
                            ${tab.disabled ? 'cursor-not-allowed text-gray-400' : ''}
                        `}
                        aria-current={activeTab === tab.name ? 'page' : undefined}
                    >
                        {tab.name}
                    </button>
                ))}
            </nav>
        </div>
    );
};

export default Tabs;