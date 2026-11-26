/**
 * Full English translations for First Aid LMS course content (Handbook 44).
 * Keys match Hebrew title / question text in the database for migration matching.
 */
module.exports = {
  course: {
    title: 'First Aid Course — Handbook 44',
    description: 'First aid, CPR, and emergency care e-learning course',
  },

  modules: {
    'יסודות עזרה ראשונה': 'Foundations of First Aid',
    'הערכת מצב': 'Scene & Patient Assessment',
    'החייאה': 'CPR',
    'מצבי חירום נשימתיים': 'Respiratory Emergencies',
    'מצבי חירום רפואיים': 'Medical Emergencies',
    'מצבי סביבה': 'Environmental Emergencies',
    'טראומה': 'Trauma',
  },

  slides: {
    'מהי עזרה ראשונה?': {
      title: 'What is First Aid?',
      content: `<h2>What is First Aid?</h2>
      <p>First aid is immediate care given to a person who is injured or suddenly ill, until professional medical help arrives.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0;">
        <tr style="background: var(--brand-cream);">
          <th style="padding: 1rem; border: 2px solid var(--brand-deep); text-align: start;">Saving life</th>
          <th style="padding: 1rem; border: 2px solid var(--brand-deep); text-align: start;">Preventing deterioration</th>
          <th style="padding: 1rem; border: 2px solid var(--brand-deep); text-align: start;">Initial support</th>
        </tr>
        <tr>
          <td style="padding: 1rem; border: 2px solid var(--border-color);">Providing immediate care that can save the casualty's life</td>
          <td style="padding: 1rem; border: 2px solid var(--border-color);">Stopping the condition from worsening and protecting the casualty</td>
          <td style="padding: 1rem; border: 2px solid var(--border-color);">Assisting until advanced medical care is available</td>
        </tr>
      </table>
      
      <p><strong>☐ Important to remember</strong></p>
      <p>First aid can make the difference between life and death and can prevent irreversible harm. Every second counts in an emergency.</p>`,
    },

    'משולש החיים': {
      title: 'The Triangle of Life',
      content: `<h2>The Triangle of Life</h2>
      <p>The triangle of life represents the three organs most essential for survival: <strong>the brain, the heart, and the lungs</strong>. Injury or failure of any one of them is an immediate life threat.</p>
      
      <div style="display: flex; flex-direction: column; gap: 1.5rem; margin: 2rem 0;">
        <div style="padding: 1.5rem; background: #e3f2fd; border-inline-start: 4px solid #2196f3; border-radius: 8px;">
          <h3 style="margin-top: 0;">The Heart</h3>
          <p style="margin-bottom: 0;"><strong>The blood pump</strong> — circulates blood and oxygen throughout the body</p>
        </div>
        
        <div style="padding: 1.5rem; background: #e8f5e9; border-inline-start: 4px solid #4caf50; border-radius: 8px;">
          <h3 style="margin-top: 0;">The Lungs</h3>
          <p style="margin-bottom: 0;"><strong>The respiratory system</strong> — supply oxygen and remove carbon dioxide</p>
        </div>
        
        <div style="padding: 1.5rem; background: #fff3e0; border-inline-start: 4px solid #ff9800; border-radius: 8px;">
          <h3 style="margin-top: 0;">The Brain</h3>
          <p style="margin-bottom: 0;"><strong>The control center</strong> — manages all body functions</p>
        </div>
      </div>
      
      <p><strong>☐ Critical principle</strong></p>
      <p>Injury to any of the three vital organs — brain, heart, or lungs — is an immediate life threat and requires immediate intervention. Each of these organs performs a vital function that sustains life.</p>`,
    },

    'המוח – מרכז השליטה של הגוף': {
      title: 'The Brain — The Body’s Control Center',
      content: `<h2>The Brain — The Body’s Control Center</h2>
      <p>The brain is the central organ of the nervous system, responsible for managing and coordinating all body functions — both physical and cognitive.</p>
      
      <h3>Main functions:</h3>
      <ul style="line-height: 2;">
        <li><strong>Control of automatic vital functions:</strong> breathing, heart rate, body temperature regulation, and blood pressure</li>
        <li><strong>Coordination of movement:</strong> voluntary and involuntary muscle movements</li>
        <li><strong>Processing sensory information:</strong> vision, hearing, smell, taste, and touch</li>
        <li><strong>Memory and learning:</strong> storing and retrieving information</li>
        <li><strong>Level of consciousness:</strong> managing wakefulness and sleep</li>
      </ul>
      
      <p><strong>The importance of oxygen to the brain:</strong></p>
      <p>The brain consumes more oxygen than any other organ — about 20% of the body's total oxygen consumption — even though it is only about 2% of body weight.</p>
      
      <p><strong>Possible injuries:</strong></p>
      <ul style="line-height: 2;">
        <li>Lack of oxygen (anoxia) — can cause irreversible damage within minutes</li>
        <li>Head injuries (trauma) — may cause intracranial bleeding, edema, or raised intracranial pressure</li>
        <li>Stroke — interruption of blood supply to the brain</li>
      </ul>`,
    },

    'סיווג רמות הכרה': {
      title: 'Levels of Consciousness',
      content: `<h2>Levels of Consciousness</h2>
      <p>Assessing the casualty’s level of consciousness is essential for determining the severity of injury and making treatment decisions.</p>
      
      <h3>Main levels of consciousness:</h3>
      
      <div style="padding: 1rem; background: #e8f5e9; border-radius: 8px; margin: 1rem 0;">
        <h4 style="margin-top: 0;">Fully conscious</h4>
        <p>The casualty is awake, responsive, understands and answers questions. Knows who they are, where they are, and what happened.</p>
      </div>
      
      <div style="padding: 1rem; background: #fff3e0; border-radius: 8px; margin: 1rem 0;">
        <h4 style="margin-top: 0;">Partial consciousness / confusion</h4>
        <p>The casualty is awake but confused, cannot answer all questions, or has difficulty understanding what is happening around them.</p>
      </div>
      
      <div style="padding: 1rem; background: #ffebee; border-radius: 8px; margin: 1rem 0;">
        <h4 style="margin-top: 0;">Unconscious / unresponsive</h4>
        <p>The casualty does not respond to stimuli, does not answer questions, and does not respond to pain. A life-threatening condition requiring immediate intervention.</p>
      </div>
      
      <h3>The AVPU method:</h3>
      <ul style="line-height: 2;">
        <li><strong>A - Alert</strong>: the casualty is awake and fully conscious</li>
        <li><strong>V - Voice</strong>: responds to voice but is not fully alert</li>
        <li><strong>P - Pain</strong>: responds to pain only</li>
        <li><strong>U - Unresponsive</strong>: does not respond to any stimulus</li>
      </ul>`,
    },

    'מדדים חיוניים': {
      title: 'Vital Signs',
      content: `<h2>Vital Signs</h2>
      <p>Vital signs are the basic body measurements that indicate normal function of the vital life systems.</p>
      
      <h3>The main vital signs:</h3>
      
      <div style="display: grid; gap: 1rem; margin: 1.5rem 0;">
        <div style="padding: 1rem; border: 2px solid var(--brand-deep); border-radius: 8px;">
          <h4 style="margin-top: 0;">Pulse</h4>
          <p>Number of heartbeats per minute. Adult: 60–100 beats per minute. Child: 80–120 beats per minute.</p>
        </div>
        
        <div style="padding: 1rem; border: 2px solid var(--brand-deep); border-radius: 8px;">
          <h4 style="margin-top: 0;">Respiration</h4>
          <p>Number of breaths per minute. Adult: 12–20 breaths per minute. Child: 20–30 breaths per minute.</p>
        </div>
        
        <div style="padding: 1rem; border: 2px solid var(--brand-deep); border-radius: 8px;">
          <h4 style="margin-top: 0;">Blood Pressure</h4>
          <p>Pressure of blood in the arteries. Normal: 120/80 mmHg. Can only be measured with medical equipment.</p>
        </div>
        
        <div style="padding: 1rem; border: 2px solid var(--brand-deep); border-radius: 8px;">
          <h4 style="margin-top: 0;">Body temperature</h4>
          <p>Normal: 36.5–37.5°C. Fever above 38°C indicates illness or infection.</p>
        </div>
      </div>
      
      <p><strong>Important:</strong> Any deviation from normal values may indicate a medical problem that requires treatment.</p>`,
    },

    'החייאה למבוגר - סכמת החייאה': {
      title: 'Adult CPR — Resuscitation Algorithm',
      content: `<h2>Adult CPR — Resuscitation Algorithm</h2>
      
      <h3>First steps:</h3>
      <ol style="line-height: 2.5; font-size: 1.1rem;">
        <li><strong>Check responsiveness</strong> — gently shake the casualty and ask: "Can you hear me?"</li>
        <li><strong>Call for help</strong> — "Is there a doctor here?" or "Call EMS — 101!"</li>
        <li><strong>Open the airway</strong> — head tilt–chin lift</li>
        <li><strong>Check breathing</strong> — look (chest movement), listen (breath sounds), feel (air on the cheek) — for 10 seconds</li>
      </ol>
      
      <h3>If there is no breathing:</h3>
      <div style="background: #ffebee; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #f44336;">
        <p style="font-size: 1.2rem; font-weight: bold; margin-bottom: 1rem;">Start CPR!</p>
        <ol style="line-height: 2.5; font-size: 1.1rem;">
          <li><strong>30 chest compressions</strong> — center of the chest, depth 5–6 cm, rate 100–120 compressions per minute</li>
          <li><strong>2 rescue breaths</strong> — mouth-to-mouth, each breath lasting one second</li>
          <li><strong>Continue cycles of 30:2</strong> — 30 compressions and 2 breaths, without interruption</li>
        </ol>
        <p style="margin-top: 1rem;"><strong>Continue CPR without stopping</strong> until professional medical help arrives or an AED is attached.</p>
      </div>
      
      <h3>Important to remember:</h3>
      <ul style="line-height: 2;">
        <li>Do not stop CPR without a justified reason</li>
        <li>Chest compressions are the most important — if you cannot or do not want to give breaths, perform compressions only</li>
        <li>If an AED is available — attach it immediately and follow its prompts</li>
        <li>High-quality CPR saves lives!</li>
      </ul>`,
    },

    'החייאת ילד': {
      title: 'Child CPR',
      content: `<h2>Child CPR</h2>
      <p>Child CPR is similar to adult CPR, but there are several important differences:</p>
      
      <h3>Main differences in child CPR:</h3>
      
      <div style="background: #e3f2fd; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h4 style="margin-top: 0;">Child age: 1–8 years</h4>
        
        <h5>Resuscitation algorithm:</h5>
        <ul style="line-height: 2;">
          <li>Start with 5 initial rescue breaths</li>
          <li>Then: <strong>15 chest compressions : 2 breaths</strong> (not 30:2 as in adults!)</li>
          <li>Compression depth: about one-third of chest depth</li>
          <li>Rate: 100–120 compressions per minute (same as adults)</li>
        </ul>
      </div>
      
      <h3>CPR steps:</h3>
      <ol style="line-height: 2.5;">
        <li><strong>Check responsiveness</strong> — gentle shake and ask</li>
        <li><strong>Call for help</strong> — "Call EMS!"</li>
        <li><strong>Open the airway</strong> — gentle head tilt backward</li>
        <li><strong>Check breathing</strong> — 10 seconds</li>
        <li><strong>5 initial rescue breaths</strong> — if not breathing</li>
        <li><strong>30 chest compressions</strong> — center of the chest</li>
        <li><strong>2 rescue breaths</strong></li>
        <li><strong>Continue 15:2</strong> — 15 compressions and 2 breaths</li>
      </ol>
      
      <p><strong>Important:</strong> In children, the cause of cardiac arrest is often respiratory, so rescue breaths are especially important!</p>`,
    },

    'החייאת תינוקות': {
      title: 'Infant CPR',
      content: `<h2>Infant CPR</h2>
      <p>Infant = from birth to one year of age. CPR differs significantly from adult or child CPR.</p>
      
      <div style="background: #fff3e0; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #ff9800;">
        <h3 style="margin-top: 0;">Important differences in infant CPR:</h3>
        
        <h4>Resuscitation algorithm:</h4>
        <ul style="line-height: 2;">
          <li>Start with <strong>5 initial rescue breaths</strong></li>
          <li>Then: <strong>15 chest compressions : 2 breaths</strong></li>
          <li>Chest compressions with two fingers or two fingers + thumb</li>
          <li>Depth: about one-third of chest depth</li>
          <li>Rate: 100–120 compressions per minute</li>
        </ul>
        
        <h4>Compression technique:</h4>
        <ul style="line-height: 2;">
          <li>Compression location: below the nipple line, center of the chest</li>
          <li>Use 2 fingers (index + middle) or 2 fingers + thumb</li>
          <li>Place the infant on a firm surface</li>
        </ul>
        
        <h4>Ventilation technique:</h4>
        <ul style="line-height: 2;">
          <li>Mouth-to-mouth-and-nose together</li>
          <li>Gentler breaths — only a cheekful of air</li>
          <li>Each breath lasting one second</li>
        </ul>
      </div>
      
      <h3>CPR steps:</h3>
      <ol style="line-height: 2.5;">
        <li><strong>Check responsiveness</strong> — gentle tap on the sole of the foot</li>
        <li><strong>Call for help</strong> — "Call EMS!"</li>
        <li><strong>Open the airway</strong> — very gentle tilt</li>
        <li><strong>Check breathing</strong> — 10 seconds</li>
        <li><strong>5 initial rescue breaths</strong></li>
        <li><strong>30 chest compressions</strong> — with two fingers</li>
        <li><strong>2 rescue breaths</strong> — mouth-to-mouth-and-nose</li>
        <li><strong>Continue 15:2</strong></li>
      </ol>
      
      <p><strong>Most important:</strong> In infants, the cause of cardiac arrest is almost always respiratory, so rescue breaths are critical!</p>`,
    },

    'דפיברילטור (AED)': {
      title: 'Automated External Defibrillator (AED)',
      content: `<h2>Defibrillator — Automated External Defibrillator (AED)</h2>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #4caf50;">
        <h3 style="margin-top: 0;">What is a defibrillator?</h3>
        <p>An automatic electrical device that analyzes the heart rhythm and delivers a shock when needed. <strong>Correct use of an AED can save lives!</strong></p>
      </div>
      
      <h3>When to use an AED?</h3>
      <ul style="line-height: 2;">
        <li>On an unresponsive casualty who is not breathing</li>
        <li>In cardiac arrest (cessation of heart activity)</li>
        <li>Whenever the device is available — use it immediately!</li>
      </ul>
      
      <h3>Steps for using an AED:</h3>
      <ol style="line-height: 2.5;">
        <li><strong>Turn on the device</strong> — open the case and power on the AED (usually a green button)</li>
        <li><strong>Attach the pads</strong> — stick the pads on the chest according to the device instructions
          <ul style="margin-inline-start: 2rem;">
            <li>One pad — below the right clavicle</li>
            <li>Second pad — below the left armpit, on the side</li>
          </ul>
        </li>
        <li><strong>Stay clear of the casualty</strong> — the device analyzes the heart rhythm — do not touch the casualty!</li>
        <li><strong>Follow the device prompts</strong> — the AED will speak and guide you</li>
        <li><strong>If the device advises a shock:</strong>
          <ul style="margin-inline-start: 2rem;">
            <li>Ensure no one is touching the casualty</li>
            <li>Press the shock button (flashing button)</li>
          </ul>
        </li>
        <li><strong>Continue CPR</strong> — after the shock, continue 30:2 (30 compressions, 2 breaths)</li>
        <li><strong>The device will check again</strong> — continue following its prompts</li>
      </ol>
      
      <div style="background: #ffebee; padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
        <p><strong>⚠️ Important to remember:</strong></p>
        <ul style="line-height: 2; margin-bottom: 0;">
          <li>Do not use an AED on a wet casualty — dry them first</li>
          <li>Do not use water near the device</li>
          <li>If the casualty has a pacemaker — place the pads at least 8 cm away from it</li>
          <li>If there are jewelry or metal objects on the chest — remove them</li>
        </ul>
      </div>
      
      <p><strong>Important:</strong> An AED is safe to use, even by people without medical training. The device guides the user and helps prevent errors.</p>`,
    },

    'חנק מגוף זר': {
      title: 'Foreign-Body Airway Obstruction (Choking)',
      content: `<h2>Foreign-Body Airway Obstruction (Choking)</h2>
      <p>Foreign-body airway obstruction is a dangerous emergency that occurs when a foreign object (food, toy, etc.) blocks the airway.</p>
      
      <h3>Signs of choking:</h3>
      <ul style="line-height: 2;">
        <li>The casualty clutches the throat (universal sign)</li>
        <li>Difficulty breathing or noisy breathing</li>
        <li>Coughing</li>
        <li>Difficulty speaking or inability to speak</li>
        <li>Color change — face turns blue or red</li>
        <li>Altered consciousness or loss of consciousness</li>
      </ul>
      
      <div style="background: #ffebee; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #f44336;">
        <h3 style="margin-top: 0;">Choking treatment — adult or child over one year:</h3>
        
        <h4>If the casualty is conscious and coughing:</h4>
        <ul style="line-height: 2;">
          <li>Encourage them to cough</li>
          <li>Do not slap them on the back</li>
          <li>Monitor their condition</li>
        </ul>
        
        <h4>If the cough is ineffective or the casualty cannot speak:</h4>
        <ol style="line-height: 2.5;">
          <li><strong>5 back blows</strong> — stand behind the casualty, strike between the shoulder blades with the heel of the hand</li>
          <li><strong>5 abdominal thrusts (Heimlich)</strong> — stand behind the casualty, arms around the abdomen, thrusts inward and upward</li>
          <li><strong>Repeat 5+5</strong> until the foreign body comes out or the casualty becomes unresponsive</li>
        </ol>
        
        <h4>If the casualty is unresponsive:</h4>
        <ol style="line-height: 2.5;">
          <li>Start CPR (30:2)</li>
          <li>Each time you open the airway to check breathing, look for a visible foreign body in the mouth</li>
          <li>If visible — try to remove it with your fingers</li>
          <li>Continue CPR</li>
        </ol>
      </div>
      
      <div style="background: #e3f2fd; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Choking treatment — infant (under one year):</h3>
        <ol style="line-height: 2.5;">
          <li><strong>5 back blows</strong> — infant on your forearm, head down, strike between the shoulder blades</li>
          <li><strong>5 chest thrusts</strong> — infant on your forearm, thrusts with two fingers (as in CPR)</li>
          <li><strong>Repeat 5+5</strong> until the foreign body comes out or the infant becomes unresponsive</li>
          <li>If the infant is unresponsive — start CPR</li>
        </ol>
      </div>`,
    },

    'אסתמה': {
      title: 'Asthma',
      content: `<h2>Asthma</h2>
      <p>Asthma is a chronic disease of the airways that causes attacks of shortness of breath, coughing, and wheezing.</p>
      
      <h3>Signs of an asthma attack:</h3>
      <ul style="line-height: 2;">
        <li>Shortness of breath</li>
        <li>Coughing</li>
        <li>Wheezing</li>
        <li>Difficulty speaking</li>
        <li>Tightness of the chest muscles</li>
        <li>Anxiety</li>
        <li>Use of accessory muscles for breathing</li>
      </ul>
      
      <h3>Treatment of an asthma attack:</h3>
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <ol style="line-height: 2.5;">
          <li><strong>Sit the casualty upright</strong> — comfortable position with support for the arms</li>
          <li><strong>Calm the casualty</strong> — speak in a calm voice</li>
          <li><strong>Check for an inhaler</strong> — most people with asthma carry one</li>
          <li><strong>Help with the inhaler</strong> — if the casualty cannot use it alone</li>
          <li><strong>Provide fresh air</strong> — open windows, keep away from triggers</li>
          <li><strong>Call EMS</strong> — if there is no improvement within a few minutes or the condition worsens</li>
        </ol>
      </div>
      
      <h3>When to call EMS (101)?</h3>
      <ul style="line-height: 2;">
        <li>First attack without a prior diagnosis</li>
        <li>No improvement after using the inhaler</li>
        <li>The casualty cannot speak</li>
        <li>Blue color around the lips</li>
        <li>Loss of consciousness or altered consciousness</li>
        <li>No response to the inhaler</li>
      </ul>
      
      <p><strong>Important:</strong> A severe asthma attack is a life-threatening condition that requires immediate medical care.</p>`,
    },

    'עילפון': {
      title: 'Syncope (Fainting)',
      content: `<h2>Syncope (Fainting)</h2>
      <p>Fainting is a temporary loss of consciousness usually caused by insufficient blood supply to the brain.</p>
      
      <h3>Common causes of fainting:</h3>
      <ul style="line-height: 2;">
        <li>Drop in blood pressure</li>
        <li>Anxiety or emotional stress</li>
        <li>Prolonged standing</li>
        <li>High ambient heat</li>
        <li>Dehydration</li>
        <li>Holding the breath for a long time</li>
        <li>Sudden change of position</li>
      </ul>
      
      <h3>Warning signs before fainting:</h3>
      <ul style="line-height: 2;">
        <li>Dizziness</li>
        <li>Sweating</li>
        <li>Pallor</li>
        <li>Trembling</li>
        <li>Blurred vision</li>
        <li>Altered consciousness</li>
      </ul>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of fainting:</h3>
        
        <h4>If the casualty is still conscious (before fainting):</h4>
        <ol style="line-height: 2.5;">
          <li>Sit them down or lay them down</li>
          <li>Have them lower their head between the knees (if sitting)</li>
          <li>Calm them</li>
          <li>Elevate the legs (if lying down)</li>
        </ol>
        
        <h4>If the casualty is already unconscious:</h4>
        <ol style="line-height: 2.5;">
          <li><strong>Check responsiveness</strong> — do they respond?</li>
          <li><strong>Check breathing</strong> — are they breathing?</li>
          <li><strong>If breathing:</strong>
            <ul style="margin-inline-start: 2rem;">
              <li>Place them in the recovery position (on their side)</li>
              <li>Elevate the legs (if there is no suspicion of spinal injury)</li>
              <li>Loosen tight clothing</li>
              <li>Provide fresh air</li>
              <li>Call EMS if they do not wake within a minute or two</li>
            </ul>
          </li>
          <li><strong>If not breathing:</strong> start CPR!</li>
        </ol>
      </div>
      
      <p><strong>Important:</strong> If the casualty wakes within a few minutes and feels well, it is probably simple fainting. If they do not wake or there are additional signs — call EMS immediately!</p>`,
    },

    'אלרגיה ושוק אנפילקטי': {
      title: 'Allergy and Anaphylactic Shock',
      content: `<h2>Allergy and Anaphylactic Shock</h2>
      <p>Anaphylactic shock is a severe, life-threatening allergic reaction that can occur within minutes after exposure to an allergen.</p>
      
      <h3>Signs of anaphylactic shock:</h3>
      <ul style="line-height: 2;">
        <li>Difficulty breathing or wheezing</li>
        <li>Swelling of the face, lips, tongue, or throat</li>
        <li>Rash or redness of the skin</li>
        <li>Intense itching</li>
        <li>Rapid, weak pulse</li>
        <li>Drop in blood pressure</li>
        <li>Dizziness or loss of consciousness</li>
        <li>Nausea and vomiting</li>
      </ul>
      
      <div style="background: #ffebee; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #f44336;">
        <h3 style="margin-top: 0;">Treatment of anaphylactic shock:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Call EMS immediately! (101)</strong> — this is a life-threatening emergency</li>
          <li><strong>Check for an epinephrine auto-injector (EpiPen)</strong> — if available, help use it</li>
          <li><strong>Sit the casualty</strong> — if breathing, in a comfortable position</li>
          <li><strong>Calm the casualty</strong></li>
          <li><strong>If there is breathing difficulty</strong> — open the airway, remove objects from the mouth</li>
          <li><strong>If unresponsive and not breathing</strong> — start CPR!</li>
          <li><strong>Remove the allergen if possible</strong> — bee stinger, etc.</li>
        </ol>
      </div>
      
      <p><strong>Important:</strong> Anaphylactic shock can be fatal within minutes. Do not wait — call EMS immediately!</p>`,
    },

    'הרעלות': {
      title: 'Poisoning',
      content: `<h2>Poisoning</h2>
      <p>Poisoning is a condition in which a toxic substance enters the body and impairs its normal function.</p>
      
      <h3>Routes of poison entry into the body:</h3>
      <ul style="line-height: 2;">
        <li>Ingestion (drinking or eating)</li>
        <li>Inhalation (breathing gases or vapors)</li>
        <li>Skin contact</li>
        <li>Injection</li>
      </ul>
      
      <h3>Signs of poisoning:</h3>
      <ul style="line-height: 2;">
        <li>Nausea and vomiting</li>
        <li>Abdominal pain</li>
        <li>Diarrhea</li>
        <li>Difficulty breathing</li>
        <li>Burns around the mouth (ingestion poisoning)</li>
        <li>Skin rash (contact poisoning)</li>
        <li>Altered consciousness or loss of consciousness</li>
        <li>Seizures</li>
      </ul>
      
      <div style="background: #fff3e0; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of poisoning:</h3>
        
        <h4>General principles:</h4>
        <ol style="line-height: 2.5;">
          <li><strong>Call EMS (101)</strong> — ensure information about the type of poison is provided</li>
          <li><strong>Ensure safety</strong> — do not enter a hazardous area without appropriate equipment</li>
          <li><strong>Remove the casualty from the poison</strong></li>
          <li><strong>Maintain an open airway</strong></li>
          <li><strong>Do not induce vomiting</strong> — unless EMS or a physician instructs you to</li>
          <li><strong>Keep a sample of the substance</strong> — if possible, take it to the doctor</li>
        </ol>
        
        <h4>Ingestion poisoning:</h4>
        <ul style="line-height: 2;">
          <li>Do not induce vomiting</li>
          <li>If the casualty is conscious — give sips of water (only if EMS instructs)</li>
          <li>Do not try to neutralize the poison</li>
        </ul>
        
        <h4>Inhalation poisoning:</h4>
        <ul style="line-height: 2;">
          <li>Move the casualty to a well-ventilated area</li>
          <li>Ensure your own safety — do not enter a hazardous area</li>
          <li>If unresponsive and not breathing — start CPR</li>
        </ul>
        
        <h4>Contact poisoning:</h4>
        <ul style="line-height: 2;">
          <li>Remove contaminated clothing</li>
          <li>Rinse with running water for 15–20 minutes</li>
          <li>Do not scrub</li>
        </ul>
      </div>
      
      <p><strong>Important:</strong> In case of poisoning — always call EMS. Do not try to treat alone!</p>`,
    },

    'אוטם בשריר הלב (התקף לב)': {
      title: 'Myocardial Infarction (Heart Attack)',
      content: `<h2>Myocardial Infarction (Heart Attack)</h2>
      <p>A myocardial infarction occurs when a coronary artery is blocked or occluded, leading to lack of blood and oxygen supply to the heart muscle.</p>
      
      <h3>Signs of a heart attack:</h3>
      <ul style="line-height: 2;">
        <li><strong>Chest pain or pressure</strong> — usually in the center of the chest; may radiate to the arms, shoulders, neck, jaw, or back</li>
        <li>Shortness of breath</li>
        <li>Sweating</li>
        <li>Nausea or vomiting</li>
        <li>Dizziness</li>
        <li>Anxiety</li>
        <li>Extreme fatigue</li>
      </ul>
      
      <div style="background: #ffebee; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #f44336;">
        <p><strong>⚠️ Important:</strong> Not all heart attacks present with classic chest pain. In women and older adults the signs may differ (shortness of breath, fatigue, nausea).</p>
      </div>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of a heart attack:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Call EMS immediately! (101)</strong> — every minute counts</li>
          <li><strong>Sit the casualty</strong> — comfortable position, semi-sitting</li>
          <li><strong>Calm the casualty</strong> — fear and anxiety worsen the condition</li>
          <li><strong>Loosen tight clothing</strong></li>
          <li><strong>Provide fresh air</strong></li>
          <li><strong>Check for medications</strong> — aspirin (if EMS instructs) or nitroglycerin (for heart patients)</li>
          <li><strong>Prepare yourself for CPR</strong> — if the casualty becomes unresponsive, start CPR</li>
          <li><strong>If an AED is available</strong> — prepare it for use</li>
        </ol>
      </div>
      
      <p><strong>Time = heart muscle:</strong> Every minute counts in a heart attack. The sooner medical care arrives, the less damage to the heart muscle.</p>`,
    },

    'סוכרת והיפוגליקמיה': {
      title: 'Diabetes and Hypoglycemia',
      content: `<h2>Diabetes and Hypoglycemia</h2>
      <p>Hypoglycemia (low blood sugar) is a dangerous condition that can occur in people with diabetes.</p>
      
      <h3>Signs of hypoglycemia:</h3>
      <ul style="line-height: 2;">
        <li>Trembling</li>
        <li>Sweating</li>
        <li>Pallor</li>
        <li>Rapid pulse</li>
        <li>Dizziness</li>
        <li>Confusion</li>
        <li>Behavioral changes</li>
        <li>Altered consciousness or loss of consciousness</li>
        <li>Seizures</li>
      </ul>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of hypoglycemia:</h3>
        
        <h4>If the casualty is conscious:</h4>
        <ol style="line-height: 2.5;">
          <li><strong>Give sugar</strong> — candy, sweet juice, or honey</li>
          <li><strong>If no improvement within 15 minutes</strong> — give more sugar</li>
          <li><strong>After improvement</strong> — give food containing carbohydrates (sandwich, biscuit)</li>
          <li><strong>Call EMS</strong> — if there is no improvement or the condition worsens</li>
        </ol>
        
        <h4>If the casualty is unconscious or cannot swallow:</h4>
        <ol style="line-height: 2.5;">
          <li><strong>Do not try to feed them!</strong> — they may choke</li>
          <li><strong>Call EMS immediately (101)</strong></li>
          <li><strong>Place them in the recovery position</strong> — if breathing</li>
          <li><strong>If not breathing</strong> — start CPR</li>
        </ol>
      </div>
      
      <p><strong>Important:</strong> If the casualty says they have diabetes and feel unwell — give them sugar immediately, even if you are not sure it is hypoglycemia.</p>`,
    },

    'שבץ מוחי': {
      title: 'Stroke (CVA)',
      content: `<h2>Stroke</h2>
      <p>A stroke is an interruption of blood supply to the brain, causing death of brain cells.</p>
      
      <h3>Signs of stroke:</h3>
      <ul style="line-height: 2;">
        <li><strong>Sudden weakness or paralysis</strong> — of the face, arm, or leg, usually on one side of the body</li>
        <li><strong>Speech difficulties</strong> — slurred speech or confusion</li>
        <li><strong>Vision difficulties</strong> — blurred or double vision, loss of vision in one eye</li>
        <li><strong>Sudden severe headache</strong></li>
        <li><strong>Loss of balance</strong> — dizziness, difficulty walking</li>
        <li><strong>Confusion</strong></li>
      </ul>
      
      <div style="background: #fff3e0; padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
        <h4 style="margin-top: 0;">Quick check — the FAST method:</h4>
        <ul style="line-height: 2;">
          <li><strong>F - Face</strong>: ask the casualty to smile — does one side droop?</li>
          <li><strong>A - Arms</strong>: ask them to raise both arms — does one drift down?</li>
          <li><strong>S - Speech</strong>: ask them to speak — is speech unclear?</li>
          <li><strong>T - Time</strong>: if any of these signs are present — call EMS immediately!</li>
        </ul>
      </div>
      
      <div style="background: #ffebee; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #f44336;">
        <h3 style="margin-top: 0;">Treatment of stroke:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Call EMS immediately! (101)</strong> — every minute counts</li>
          <li><strong>Maintain an open airway</strong> — especially if there is vomiting</li>
          <li><strong>Lay the casualty down</strong> — on the affected side (if there is paralysis)</li>
          <li><strong>Do not give food or drink</strong> — they may choke</li>
          <li><strong>Calm the casualty</strong></li>
          <li><strong>Ensure the casualty is breathing</strong> — if not breathing, start CPR</li>
          <li><strong>Note the time of symptom onset</strong> — important for physicians</li>
        </ol>
      </div>
      
      <p><strong>Time = brain cells:</strong> In stroke, every minute counts. Rapid treatment can prevent permanent damage.</p>`,
    },

    'פרכוסים': {
      title: 'Seizures',
      content: `<h2>Seizures</h2>
      <p>A seizure is abnormal electrical activity in the brain that causes involuntary movements and sometimes loss of consciousness.</p>
      
      <h3>Signs of a seizure:</h3>
      <ul style="line-height: 2;">
        <li>Involuntary body movements</li>
        <li>Muscle rigidity</li>
        <li>Drooling from the mouth</li>
        <li>Blue lips</li>
        <li>Loss of consciousness</li>
        <li>Loss of bladder or bowel control</li>
      </ul>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of a seizure:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Leave the casualty lying down</strong> — do not try to hold them</li>
          <li><strong>Move dangerous objects away</strong> — to prevent injury</li>
          <li><strong>Place something soft under the head</strong></li>
          <li><strong>Loosen tight clothing</strong> — especially around the neck</li>
          <li><strong>Do not put anything in the mouth!</strong> — not fingers, not a spoon, nothing</li>
          <li><strong>Call EMS</strong> — if the seizure lasts more than 5 minutes or recurs</li>
          <li><strong>After the seizure</strong> — place the casualty in the recovery position</li>
          <li><strong>Check breathing</strong> — if not breathing after the seizure, start CPR</li>
        </ol>
      </div>
      
      <div style="background: #ffebee; padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
        <p><strong>⚠️ What not to do during a seizure:</strong></p>
        <ul style="line-height: 2; margin-bottom: 0;">
          <li>Do not put anything in the casualty's mouth</li>
          <li>Do not try to hold or stop the movements</li>
          <li>Do not try to wake the casualty</li>
          <li>Do not give water or medications during the seizure</li>
        </ul>
      </div>`,
    },

    'התייבשות': {
      title: 'Dehydration',
      content: `<h2>Dehydration</h2>
      <p>Dehydration is a condition in which the body loses more fluids than it takes in, leading to imbalance in body fluids.</p>
      
      <h3>Signs of dehydration:</h3>
      <ul style="line-height: 2;">
        <li>Thirst</li>
        <li>Dry mouth</li>
        <li>Dry skin</li>
        <li>Little or no sweating</li>
        <li>Dark or reduced urine</li>
        <li>Dizziness</li>
        <li>Fatigue</li>
        <li>Confusion</li>
        <li>Rapid pulse</li>
        <li>Drop in blood pressure</li>
      </ul>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of dehydration:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Remove the casualty from sun/heat</strong></li>
          <li><strong>Sit the casualty</strong> — in a cool, shaded place</li>
          <li><strong>Give water</strong> — if the casualty is conscious and can swallow</li>
          <li><strong>Give isotonic drinks</strong> — if available (replace salts)</li>
          <li><strong>Cool the casualty</strong> — wet with cold towels, fan</li>
          <li><strong>Call EMS</strong> — if dehydration is severe or the casualty does not improve</li>
          <li><strong>If unconscious</strong> — place in the recovery position, call EMS</li>
        </ol>
      </div>
      
      <p><strong>Important:</strong> Severe dehydration is a life-threatening condition. Treat it immediately and prevent it.</p>`,
    },

    'היפותרמיה (היפותרמיה)': {
      title: 'Hypothermia',
      content: `<h2>Hypothermia</h2>
      <p>Hypothermia is a drop in body temperature below 35°C, which endangers body function.</p>
      
      <h3>Signs of hypothermia:</h3>
      <ul style="line-height: 2;">
        <li>Shivering (in the early stages)</li>
        <li>Cold, pale skin</li>
        <li>Weak, slow pulse</li>
        <li>Slow, shallow breathing</li>
        <li>Confusion</li>
        <li>Extreme fatigue</li>
        <li>Lack of response</li>
        <li>Loss of consciousness</li>
      </ul>
      
      <div style="background: #e3f2fd; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of hypothermia:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Remove from the cold</strong> — move to a warm, sheltered place</li>
          <li><strong>Remove wet clothing</strong> — replace with dry clothes</li>
          <li><strong>Warm the casualty</strong> — cover with blankets, skin-to-skin contact, warm drinks (if conscious)</li>
          <li><strong>Do not warm too quickly!</strong> — rapid warming can cause harm</li>
          <li><strong>Do not place in hot water</strong> — this is dangerous</li>
          <li><strong>Check breathing</strong> — if not breathing, start CPR</li>
          <li><strong>Call EMS</strong> — especially if hypothermia is severe</li>
        </ol>
      </div>
      
      <p><strong>Important:</strong> Severe hypothermia is a life-threatening condition that requires immediate medical care.</p>`,
    },

    'הכשת נחש': {
      title: 'Snakebite',
      content: `<h2>Snakebite</h2>
      <p>A venomous snakebite is a medical emergency that requires immediate treatment.</p>
      
      <h3>Signs of snakebite:</h3>
      <ul style="line-height: 2;">
        <li>Bite marks — two punctures or a scratch</li>
        <li>Local pain</li>
        <li>Swelling around the bite site</li>
        <li>Color change — red, blue</li>
        <li>Nausea and vomiting</li>
        <li>Difficulty breathing</li>
        <li>Confusion</li>
        <li>Rapid pulse</li>
        <li>Weakness</li>
      </ul>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of snakebite:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Move the casualty away from the snake</strong> — ensure the snake is far away</li>
          <li><strong>Call EMS immediately! (101)</strong> — it is important to reach hospital quickly</li>
          <li><strong>Lay the casualty down</strong> — movement increases venom absorption</li>
          <li><strong>Keep the bitten limb in a low position</strong> — below heart level</li>
          <li><strong>Remove jewelry and tight clothing</strong> — before swelling increases</li>
          <li><strong>Keep the casualty calm</strong></li>
          <li><strong>Note the type of snake if possible</strong> — helps physicians</li>
          <li><strong>Do not cut the bite site</strong></li>
          <li><strong>Do not suck out the venom</strong></li>
          <li><strong>Do not apply ice</strong></li>
          <li><strong>Do not apply a tourniquet</strong> — unless EMS instructs you to</li>
        </ol>
      </div>
      
      <div style="background: #ffebee; padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
        <p><strong>⚠️ What not to do for a snakebite:</strong></p>
        <ul style="line-height: 2; margin-bottom: 0;">
          <li>Do not cut the bite site</li>
          <li>Do not suck out the venom</li>
          <li>Do not apply ice</li>
          <li>Do not apply a tourniquet (usually)</li>
          <li>Do not run or move — this increases venom absorption</li>
        </ul>
      </div>`,
    },

    'מבוא לטראומה': {
      title: 'Introduction to Trauma',
      content: `<h2>Introduction to Trauma</h2>
      <p>Trauma is physical injury resulting from external force — accident, fall, blow, etc.</p>
      
      <h3>Principles of trauma care:</h3>
      <ol style="line-height: 2.5;">
        <li><strong>Safety</strong> — ensure the scene is safe for you and the casualty</li>
        <li><strong>Rapid assessment</strong> — check consciousness, breathing, bleeding</li>
        <li><strong>Control catastrophic bleeding</strong> — stop massive bleeding</li>
        <li><strong>Cervical spine immobilization</strong> — if spinal injury is suspected</li>
        <li><strong>Protect the airway</strong></li>
        <li><strong>Call EMS (101)</strong></li>
      </ol>
      
      <div style="background: #fff3e0; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Order of actions in trauma:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Safety</strong> — is the scene safe?</li>
          <li><strong>Airway</strong> — is it open?</li>
          <li><strong>Breathing</strong> — is the casualty breathing?</li>
          <li><strong>Circulation</strong> — pulse and bleeding (is there catastrophic bleeding?)</li>
          <li><strong>Disability</strong> — level of consciousness</li>
          <li><strong>Exposure</strong> — expose to find additional injuries</li>
        </ol>
        <p style="margin-top: 1rem; font-weight: bold;">Remember: ABCDE — the order of trauma care</p>
      </div>
      
      <h3>Suspicion of spinal injury:</h3>
      <p>If spinal injury is suspected (road traffic collision, fall from height, head injury) — immobilize the neck and hips and do not move the casualty unless you must (immediate danger).</p>`,
    },

    'פגיעות ראש': {
      title: 'Head Injuries',
      content: `<h2>Head Injuries</h2>
      <p>Head injuries are dangerous and can cause brain damage or intracranial bleeding.</p>
      
      <h3>Signs of severe head injury:</h3>
      <ul style="line-height: 2;">
        <li>Loss of consciousness (even brief)</li>
        <li>Confusion or behavioral change</li>
        <li>Nausea and vomiting</li>
        <li>Severe headache</li>
        <li>Clear fluid from the ear or nose (suspicion of basilar skull fracture)</li>
        <li>Seizures</li>
        <li>Loss of balance</li>
        <li>Slurred speech</li>
      </ul>
      
      <div style="background: #ffebee; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0; border-inline-start: 4px solid #f44336;">
        <h3 style="margin-top: 0;">Treatment of head injury:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Immobilize the neck</strong> — manually or with a collar</li>
          <li><strong>Do not move the casualty</strong> — unless there is immediate danger</li>
          <li><strong>Check breathing</strong> — if not breathing, start CPR</li>
          <li><strong>If breathing</strong> — place in the recovery position (if no spinal fracture is suspected)</li>
          <li><strong>Do not block the ear/nose</strong> — if there is clear fluid</li>
          <li><strong>Control external bleeding</strong> — with direct pressure</li>
          <li><strong>Call EMS immediately (101)</strong></li>
        </ol>
      </div>
      
      <div style="background: #fff3e0; padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
        <p><strong>⚠️ Warning sign — clear fluid from the ear/nose:</strong></p>
        <p>Clear fluid from the ear or nose after a head injury may indicate a <strong>basilar skull fracture</strong>. Do not block the ear/nose — this may cause raised intracranial pressure!</p>
      </div>`,
    },

    'חבלה בעמוד שדרה': {
      title: 'Spinal Injury',
      content: `<h2>Spinal Injury</h2>
      <p>Spinal injury is a dangerous condition that can cause permanent paralysis if not managed correctly.</p>
      
      <h3>When to suspect spinal injury:</h3>
      <ul style="line-height: 2;">
        <li>Road traffic collision</li>
        <li>Fall from height</li>
        <li>Head injury</li>
        <li>Neck injury</li>
        <li>Pain in the neck or back</li>
        <li>Paralysis or weakness in the limbs</li>
        <li>Numbness in the limbs</li>
        <li>Difficulty breathing</li>
      </ul>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of spinal injury:</h3>
        <ol style="line-height: 2.5;">
          <li><strong>Manually immobilize the neck</strong> — support with your hands, do not move</li>
          <li><strong>Do not move the casualty!</strong> — unless there is immediate danger (fire, water, etc.)</li>
          <li><strong>Check breathing</strong> — if not breathing, start CPR while maintaining cervical alignment</li>
          <li><strong>Call EMS immediately (101)</strong> — a professional team will know how to move safely</li>
          <li><strong>If you must move</strong> (immediate danger):
            <ul style="margin-inline-start: 2rem;">
              <li>Several people are needed</li>
              <li>Maintain full alignment of head, neck, and back</li>
              <li>Move like a "log" — everything together</li>
              <li>Use a rigid board if available</li>
            </ul>
          </li>
        </ol>
      </div>
      
      <div style="background: #ffebee; padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
        <p><strong>⚠️ Most important:</strong></p>
        <p>Incorrect movement of a casualty with spinal injury can cause permanent paralysis! If there is no immediate danger — do not move!</p>
      </div>`,
    },

    'שברים בגפיים': {
      title: 'Limb Fractures',
      content: `<h2>Limb Fractures</h2>
      <p>A fracture is a break in a bone. It can be a closed fracture (the bone is broken but the skin is intact) or an open fracture (the bone protrudes through the skin).</p>
      
      <h3>Signs of a fracture:</h3>
      <ul style="line-height: 2;">
        <li>Severe pain</li>
        <li>Swelling</li>
        <li>Deformity of the limb</li>
        <li>Difficulty or inability to move the limb</li>
        <li>Hearing a cracking sound at the time of injury</li>
        <li>Open fracture — bone protruding through the skin</li>
        <li>Bleeding (especially with an open fracture)</li>
      </ul>
      
      <div style="background: #e8f5e9; padding: 1.5rem; border-radius: 8px; margin: 1.5rem 0;">
        <h3 style="margin-top: 0;">Treatment of a fracture:</h3>
        
        <h4>Closed fracture:</h4>
        <ol style="line-height: 2.5;">
          <li><strong>Do not try to straighten the limb!</strong></li>
          <li><strong>Immobilize the limb</strong> — in the position you found it</li>
          <li><strong>Cool</strong> — ice or cold water (wrapped in a towel)</li>
          <li><strong>Elevate</strong> — to reduce swelling</li>
          <li><strong>Call EMS</strong> — or take to hospital</li>
        </ol>
        
        <h4>Open fracture:</h4>
        <ol style="line-height: 2.5;">
          <li><strong>Control bleeding</strong> — direct pressure around the fracture (not on the bone!)</li>
          <li><strong>Cover the fracture</strong> — sterile dressing; do not try to push the bone back</li>
          <li><strong>Immobilize the limb</strong> — in the position you found it</li>
          <li><strong>Do not try to clean the fracture</strong></li>
          <li><strong>Call EMS immediately (101)</strong></li>
        </ol>
      </div>
      
      <div style="background: #ffebee; padding: 1rem; border-radius: 8px; margin: 1.5rem 0;">
        <p><strong>⚠️ What not to do for a fracture:</strong></p>
        <ul style="line-height: 2; margin-bottom: 0;">
          <li>Do not try to straighten the limb</li>
          <li>Do not try to push a protruding bone back in an open fracture</li>
          <li>Do not clean an open fracture</li>
          <li>Do not give food or drink — surgery may be needed</li>
        </ul>
      </div>`,
    },
  },

  questions: {
    'מהי עזרה ראשונה?': {
      question: 'What is first aid?',
      options: {
        א: 'Immediate care for a person who is injured or suddenly ill, until professional medical help arrives',
        ב: 'Full hospital medical treatment',
        ג: 'Treatment only for minor injuries',
        ד: 'Treatment for adults only',
      },
      explanation:
        'First aid is immediate care given to a person who is injured or suddenly ill, until professional medical help arrives.',
    },
    'מהו משולש החיים?': {
      question: 'What is the triangle of life?',
      options: {
        א: 'The three vital organs: brain, heart, lungs',
        ב: 'The three stages of CPR',
        ג: 'Three severity levels',
        ד: 'Three types of injury',
      },
      explanation:
        'The triangle of life represents the three most vital organs: the brain, the heart, and the lungs. Injury to any one of them is an immediate life threat.',
    },
    'כמה אחוז מכלל צריכת החמצן של הגוף צורך המוח?': {
      question: 'Approximately what percentage of the body’s total oxygen consumption does the brain use?',
      options: {
        א: 'About 20%',
        ב: 'About 5%',
        ג: 'About 50%',
        ד: 'About 10%',
      },
      explanation:
        'The brain uses about 20% of the body’s total oxygen consumption, even though it is only about 2% of body weight.',
    },
    'מה מסמל האות A בשיטת AVPU?': {
      question: 'What does the letter A stand for in the AVPU method?',
      options: {
        א: 'Alert — awake and fully conscious',
        ב: 'Airway',
        ג: 'Action',
        ד: 'Ambulance',
      },
      explanation: 'In AVPU, A stands for Alert — the casualty is awake and fully conscious.',
    },
    'מהו מספר הנשימות התקין לדקה למבוגר?': {
      question: 'What is the normal number of breaths per minute for an adult?',
      options: {
        א: '12–20 breaths per minute',
        ב: '20–30 breaths per minute',
        ג: '30–40 breaths per minute',
        ד: '40–50 breaths per minute',
      },
      explanation: 'The normal adult respiratory rate is 12–20 breaths per minute.',
    },
    'מהו היחס בין לחיצות חזה להנשמות בהחייאה למבוגר?': {
      question: 'What is the ratio of chest compressions to rescue breaths in adult CPR?',
      options: {
        א: '30 compressions : 2 breaths',
        ב: '15 compressions : 2 breaths',
        ג: '30 compressions : 1 breath',
        ד: '10 compressions : 1 breath',
      },
      explanation: 'The correct ratio in adult CPR is 30 chest compressions to 2 rescue breaths.',
    },
    'מהו היחס בין לחיצות חזה להנשמות בהחייאת ילד (גיל 1-8 שנים)?': {
      question: 'What is the ratio of chest compressions to rescue breaths in child CPR (ages 1–8 years)?',
      options: {
        א: '15 compressions : 2 breaths',
        ב: '30 compressions : 2 breaths',
        ג: '5 compressions : 1 breath',
        ד: '10 compressions : 2 breaths',
      },
      explanation:
        'In child CPR (ages 1–8 years), the ratio is 15 chest compressions to 2 rescue breaths, unlike adults where the ratio is 30:2.',
    },
    'איך מבצעים לחיצות חזה בהחייאת תינוק?': {
      question: 'How are chest compressions performed in infant CPR?',
      options: {
        א: 'With two fingers or two fingers + thumb, below the nipple line',
        ב: 'With two hands, in the center of the chest',
        ג: 'With one thumb only',
        ד: 'With one hand, as in an adult',
      },
      explanation:
        'In infant CPR, chest compressions are performed with two fingers (index + middle) or two fingers + thumb, below the nipple line, in the center of the chest.',
    },
    'מה צריך לעשות לפני שימוש בדפיברילטור על נפגע רטוב?': {
      question: 'What should you do before using an AED on a wet casualty?',
      options: {
        א: 'Dry the casualty first',
        ב: 'Spray water on them',
        ג: 'Attach the pads immediately',
        ד: 'Nothing special is needed',
      },
      explanation:
        'Do not use an AED on a wet casualty — dry them first, otherwise the electricity will not be delivered correctly.',
    },
    'מה הסדר הנכון לטיפול בחנק במבוגר בהכרה?': {
      question: 'What is the correct sequence for treating choking in a conscious adult?',
      options: {
        א: '5 back blows, then 5 abdominal thrusts (Heimlich)',
        ב: '5 abdominal thrusts, then 5 back blows',
        ג: 'Immediate CPR',
        ד: 'Back blows only',
      },
      explanation:
        'The correct sequence: first 5 back blows between the shoulder blades, then 5 abdominal thrusts (Heimlich), and repeat until the foreign body comes out.',
    },
    'מה צריך לעשות תחילה בהתקף אסתמה?': {
      question: 'What should you do first during an asthma attack?',
      options: {
        א: 'Sit the casualty in a comfortable position and calm them',
        ב: 'Start CPR immediately',
        ג: 'Lay the casualty flat',
        ד: 'Give them water to drink',
      },
      explanation:
        'First, sit the casualty in a comfortable position, support their arms, and calm them. This helps them breathe better.',
    },
    'מה צריך לעשות עם נפגע מחוסר הכרה שעילף ונושם?': {
      question: 'What should you do with an unconscious fainting casualty who is breathing?',
      options: {
        א: 'Place them in the recovery position and elevate the legs',
        ב: 'Start CPR immediately',
        ג: 'Stand them up',
        ד: 'Give them water to drink',
      },
      explanation:
        'If an unconscious casualty is breathing, place them in the recovery position (on their side), elevate the legs to improve blood supply to the brain, and provide fresh air.',
    },
    'מה צריך לעשות ראשון בשוק אנפילקטי?': {
      question: 'What should you do first in anaphylactic shock?',
      options: {
        א: 'Call EMS immediately (101) — this is a life-threatening emergency',
        ב: 'Give water',
        ג: 'Lay the casualty down',
        ד: 'Wait for it to pass',
      },
      explanation:
        'Anaphylactic shock is a life-threatening emergency that can be fatal within minutes. Call EMS immediately (101) without delay.',
    },
    'מה צריך לעשות בהרעלת בליעה?': {
      question: 'What should you do in a case of ingested poisoning?',
      options: {
        א: 'Call EMS and maintain an open airway — do not induce vomiting unless EMS instructs',
        ב: 'Induce vomiting immediately',
        ג: 'Give milk or water to neutralize',
        ד: 'Wait for it to pass',
      },
      explanation:
        'In ingested poisoning, call EMS immediately, maintain an open airway, and avoid inducing vomiting unless EMS or a physician specifically instructs you to.',
    },
    'מה הסימן העיקרי של התקף לב?': {
      question: 'What is the primary sign of a heart attack?',
      options: {
        א: 'Chest pain or pressure (may radiate to the arms, neck, jaw)',
        ב: 'Headache',
        ג: 'Leg pain',
        ד: 'Cough',
      },
      explanation:
        'The primary sign of a heart attack is chest pain or pressure, usually in the center of the chest, which may radiate to the arms, shoulders, neck, jaw, or back.',
    },
    'מה צריך לתת לנפגע בהכרה עם היפוגליקמיה?': {
      question: 'What should you give a conscious casualty with hypoglycemia?',
      options: {
        א: 'Sugar — candy, sweet juice, or honey',
        ב: 'Water',
        ג: 'Salty food',
        ד: 'Nothing — just wait',
      },
      explanation:
        'If the casualty is conscious with hypoglycemia, give sugar immediately — candy, sweet juice, or honey — to raise blood sugar.',
    },
    'מה מסמל האות F בשיטת FAST לזיהוי שבץ מוחי?': {
      question: 'What does the letter F stand for in the FAST method for stroke recognition?',
      options: {
        א: 'Face — does one side droop?',
        ב: 'Faint',
        ג: 'Fever',
        ד: 'Fast',
      },
      explanation:
        'In FAST, F stands for Face — check whether the casualty can smile, and whether one side of the face droops.',
    },
    'מה לא צריך לעשות במהלך פרכוס?': {
      question: 'What should you NOT do during a seizure?',
      options: {
        א: 'Do not put anything in the casualty’s mouth',
        ב: 'Hold the casualty firmly',
        ג: 'Give the casualty water',
        ד: 'Try to wake the casualty',
      },
      explanation:
        'During a seizure, do not put anything in the casualty’s mouth — not fingers, not a spoon, nothing. This may cause broken teeth or choking.',
    },
    'מה הסימן הראשון של התייבשות?': {
      question: 'What is the first sign of dehydration?',
      options: {
        א: 'Thirst',
        ב: 'High fever',
        ג: 'Headache',
        ד: 'Cough',
      },
      explanation: 'The first and most common sign of dehydration is thirst.',
    },
    'מה צריך לעשות תחילה בהיפותרמיה?': {
      question: 'What should you do first in hypothermia?',
      options: {
        א: 'Remove the casualty from the cold and remove wet clothing',
        ב: 'Place the casualty in hot water',
        ג: 'Warm very quickly',
        ד: 'Give cold water',
      },
      explanation:
        'First, move the casualty from the cold to a warm, sheltered place, remove wet clothing, and replace with dry clothes.',
    },
    'מה צריך לעשות עם איבר מוכש נחש?': {
      question: 'What should you do with a snake-bitten limb?',
      options: {
        א: 'Keep it in a low position (below heart level) and lay the casualty down',
        ב: 'Raise it high',
        ג: 'Apply ice',
        ד: 'Cut the bite site',
      },
      explanation:
        'For a snake-bitten limb, lay the casualty down and keep the limb in a low position (below heart level) to slow venom absorption. Avoid movement.',
    },
    'מה הסדר הנכון בטיפול בטראומה?': {
      question: 'What is the correct order of trauma care?',
      options: {
        א: 'Safety, airway, breathing, pulse/bleeding, level of consciousness',
        ב: 'Bleeding, breathing, consciousness',
        ג: 'Immediate CPR',
        ד: 'Immobilize fractures, then safety',
      },
      explanation:
        'The correct order of trauma care is: Safety, Airway, Breathing, Circulation (pulse and bleeding), Disability (consciousness), Exposure — ABCDE.',
    },
    'מה צריך לעשות אם יש נוזל שקוף מהאוזן אחרי פגיעת ראש?': {
      question: 'What should you do if there is clear fluid from the ear after a head injury?',
      options: {
        א: 'Do not block the ear and call EMS — this may be a basilar skull fracture',
        ב: 'Block the ear with cloths',
        ג: 'Tilt the head to drain',
        ד: 'Rinse the ear with water',
      },
      explanation:
        'Clear fluid from the ear or nose after a head injury may indicate a basilar skull fracture. Do not block it — this may cause raised intracranial pressure. Call EMS immediately.',
    },
    'מה צריך לעשות עם נפגע שחושד שיש לו חבלת עמוד שדרה?': {
      question: 'What should you do with a casualty suspected of having a spinal injury?',
      options: {
        א: 'Manually immobilize the neck and do not move the casualty (unless there is immediate danger)',
        ב: 'Immediately stand the casualty up',
        ג: 'Try to move them alone',
        ד: 'Let them try to stand',
      },
      explanation:
        'With spinal injury, manually immobilize the neck and do not move the casualty, unless there is immediate danger. Incorrect movement can cause permanent paralysis.',
    },
    'מה צריך לעשות בשבר פתוח (כאשר העצם בולטת)?': {
      question: 'What should you do for an open fracture (when the bone is protruding)?',
      options: {
        א: 'Control catastrophic bleeding, cover the bone with a sterile dressing, and immobilize the limb as found',
        ב: 'Try to push the bone back under the skin',
        ג: 'Forcefully straighten the limb to make immobilization easier',
        ד: 'Rinse the bone with running water',
      },
      explanation:
        'For an open fracture, control bleeding with direct pressure (around the fracture, not on the bone), cover the bone with a sterile dressing, and immobilize the limb in the position found. Do not push the bone back or clean it.',
    },
  },
};
