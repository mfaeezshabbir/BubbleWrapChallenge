import React from 'react';
import AchievementsModal from './AchievementsModal';
import InstructionsModal from './InstructionsModal';
import PowerUpShop from './PowerUpShop';

const Modals = ({ ctx }: { ctx: any }) => {
  return (
    <>
      <AchievementsModal ctx={ctx} />
      <PowerUpShop ctx={ctx} />
      <InstructionsModal ctx={ctx} />
    </>
  );
};

export default Modals;
