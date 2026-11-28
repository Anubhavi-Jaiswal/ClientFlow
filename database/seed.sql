-- Seed data for ClientFlow
-- Demo user: demo@clientflow.app / demo123
-- Password hash: $2a$10$CfjtmjVeFykqe23d80AuZuqW0fG21UwwRmyd6TTcWFJzfN3gtM2si

-- Users
INSERT INTO users (id, email, name, password_hash, created_at) VALUES
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'demo@clientflow.app', 'Demo User', '$2a$10$CfjtmjVeFykqe23d80AuZuqW0fG21UwwRmyd6TTcWFJzfN3gtM2si', NOW())
ON CONFLICT (email) DO NOTHING;

-- Projects
INSERT INTO projects (id, user_id, name, client_name, description, deadline, status, public_id, created_at, updated_at) VALUES
  (
    'b1b2c3d4-e5f6-7890-abcd-ef1234567891',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'E-Commerce Platform Redesign',
    'Acme Corp',
    'Full redesign of the Acme Corp e-commerce platform including new UI, improved checkout flow, and mobile-first responsive design.',
    '2024-06-30',
    'in_progress',
    'pub_acme_ecom_001',
    NOW(),
    NOW()
  ),
  (
    'b1b2c3d4-e5f6-7890-abcd-ef1234567892',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'Mobile App MVP',
    'TechStart Inc',
    'React Native mobile app MVP for TechStart Inc. Includes user authentication, dashboard, and core feature set.',
    '2024-08-15',
    'planning',
    'pub_techstart_app_002',
    NOW(),
    NOW()
  ),
  (
    'b1b2c3d4-e5f6-7890-abcd-ef1234567893',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'Brand Identity & Website',
    'GreenLeaf Organics',
    'Complete brand identity package and marketing website for GreenLeaf Organics including logo, color palette, and 8-page website.',
    '2024-05-01',
    'completed',
    'pub_greenleaf_brand_003',
    NOW(),
    NOW()
  )
ON CONFLICT (id) DO NOTHING;

-- Milestones for Project 1 (E-Commerce Platform Redesign)
INSERT INTO milestones (id, project_id, title, description, due_date, status, sort_order, created_at) VALUES
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567801', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'Discovery & Planning', 'Requirements gathering, user research, and project planning phase.', '2024-02-15', 'completed', 0, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567802', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'UI/UX Design', 'Wireframes, mockups, and design system creation.', '2024-03-31', 'completed', 1, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567803', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'Frontend Development', 'Implementation of all UI components and pages.', '2024-05-15', 'in_progress', 2, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567804', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'Backend Integration & QA', 'API integration, testing, and bug fixes.', '2024-06-15', 'pending', 3, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567805', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'Launch & Handover', 'Production deployment, documentation, and client handover.', '2024-06-30', 'pending', 4, NOW())
ON CONFLICT (id) DO NOTHING;

-- Milestones for Project 2 (Mobile App MVP)
INSERT INTO milestones (id, project_id, title, description, due_date, status, sort_order, created_at) VALUES
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567811', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'Project Setup & Architecture', 'React Native scaffolding, navigation, and architecture decisions.', '2024-05-30', 'pending', 0, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567812', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'Authentication & Onboarding', 'User auth flows, onboarding screens, and profile setup.', '2024-06-30', 'pending', 1, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567813', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'Core Features', 'Main dashboard, primary feature set, and data display.', '2024-07-31', 'pending', 2, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567814', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'Testing & App Store Submission', 'QA testing, bug fixes, and submission to App Store / Play Store.', '2024-08-15', 'pending', 3, NOW())
ON CONFLICT (id) DO NOTHING;

-- Milestones for Project 3 (Brand Identity & Website)
INSERT INTO milestones (id, project_id, title, description, due_date, status, sort_order, created_at) VALUES
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567821', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'Brand Discovery', 'Brand strategy, mood boards, and direction approval.', '2024-02-28', 'completed', 0, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567822', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'Logo & Visual Identity', 'Logo design, color palette, typography, and brand guidelines.', '2024-03-20', 'completed', 1, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567823', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'Website Design & Development', 'All 8 website pages designed and developed.', '2024-04-20', 'completed', 2, NOW()),
  ('c1b2c3d4-e5f6-7890-abcd-ef1234567824', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'Launch & Delivery', 'Website launch, asset delivery, and final sign-off.', '2024-05-01', 'completed', 3, NOW())
ON CONFLICT (id) DO NOTHING;

-- Tasks for Project 1 - Milestone 1 (Discovery & Planning)
INSERT INTO tasks (id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at) VALUES
  ('d1000001-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567801', 'Kickoff meeting with client', 'Schedule and conduct the initial project kickoff meeting with Acme Corp stakeholders.', 'done', 'high', '2024-02-05', 'Demo User', NOW(), NOW()),
  ('d1000002-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567801', 'User research & interviews', 'Conduct 10 user interviews and compile findings report.', 'done', 'high', '2024-02-10', 'Demo User', NOW(), NOW()),
  ('d1000003-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567801', 'Competitive analysis', 'Analyze 5 competitor e-commerce platforms.', 'done', 'medium', '2024-02-12', 'Demo User', NOW(), NOW()),
  ('d1000004-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567801', 'Project scope document', 'Write and get sign-off on detailed project scope and requirements doc.', 'done', 'high', '2024-02-15', 'Demo User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Tasks for Project 1 - Milestone 2 (UI/UX Design)
INSERT INTO tasks (id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at) VALUES
  ('d1000005-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567802', 'Create information architecture', 'Map out site structure and navigation hierarchy.', 'done', 'high', '2024-03-05', 'Demo User', NOW(), NOW()),
  ('d1000006-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567802', 'Wireframes - all pages', 'Low-fidelity wireframes for 15 key pages.', 'done', 'high', '2024-03-15', 'Demo User', NOW(), NOW()),
  ('d1000007-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567802', 'Design system creation', 'Build design tokens, component library, and style guide.', 'done', 'high', '2024-03-22', 'Demo User', NOW(), NOW()),
  ('d1000008-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567802', 'High-fidelity mockups', 'Full-colour mockups for all pages with client approval.', 'done', 'high', '2024-03-31', 'Demo User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Tasks for Project 1 - Milestone 3 (Frontend Development)
INSERT INTO tasks (id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at) VALUES
  ('d1000009-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567803', 'Set up Next.js project', 'Scaffold Next.js with TypeScript, Tailwind, and project structure.', 'done', 'high', '2024-04-05', 'Demo User', NOW(), NOW()),
  ('d1000010-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567803', 'Build component library', 'Implement all reusable UI components from design system.', 'in_progress', 'high', '2024-04-20', 'Demo User', NOW(), NOW()),
  ('d1000011-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567803', 'Homepage & product listing', 'Implement homepage hero, featured products, and product grid.', 'in_progress', 'high', '2024-04-30', 'Demo User', NOW(), NOW()),
  ('d1000012-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567803', 'Product detail page', 'PDP with image gallery, variants, add-to-cart.', 'todo', 'high', '2024-05-07', 'Demo User', NOW(), NOW()),
  ('d1000013-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567803', 'Cart & checkout flow', 'Multi-step checkout with address, shipping, payment summary.', 'todo', 'high', '2024-05-15', 'Demo User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Tasks for Project 1 - Milestone 4 (Backend Integration & QA)
INSERT INTO tasks (id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at) VALUES
  ('d1000014-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567804', 'API integration - products', 'Connect product listing and detail pages to backend APIs.', 'todo', 'high', '2024-05-25', 'Demo User', NOW(), NOW()),
  ('d1000015-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567804', 'API integration - checkout', 'Wire up checkout and payments API (Stripe).', 'todo', 'high', '2024-06-01', 'Demo User', NOW(), NOW()),
  ('d1000016-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567804', 'Cross-browser QA', 'Test on Chrome, Firefox, Safari, Edge, and mobile devices.', 'todo', 'medium', '2024-06-10', 'Demo User', NOW(), NOW()),
  ('d1000017-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567804', 'Performance optimisation', 'Lighthouse audit, image optimisation, Core Web Vitals fixes.', 'todo', 'medium', '2024-06-15', 'Demo User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Tasks for Project 1 - Milestone 5 (Launch)
INSERT INTO tasks (id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at) VALUES
  ('d1000018-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567805', 'Production deployment', 'Deploy to Vercel, configure DNS, SSL, env vars.', 'todo', 'high', '2024-06-25', 'Demo User', NOW(), NOW()),
  ('d1000019-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567805', 'Client training session', 'Walkthrough of CMS and admin panel for client team.', 'todo', 'medium', '2024-06-28', 'Demo User', NOW(), NOW()),
  ('d1000020-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567891', 'c1b2c3d4-e5f6-7890-abcd-ef1234567805', 'Handover documentation', 'Write technical documentation and user guide.', 'todo', 'medium', '2024-06-30', 'Demo User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Tasks for Project 2 (Mobile App MVP)
INSERT INTO tasks (id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at) VALUES
  ('d2000001-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567811', 'Initialise React Native project', 'Set up Expo/RN project with TypeScript and linting.', 'todo', 'high', '2024-05-25', 'Demo User', NOW(), NOW()),
  ('d2000002-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567811', 'Configure navigation', 'Set up React Navigation stack/tab navigators.', 'todo', 'high', '2024-05-28', 'Demo User', NOW(), NOW()),
  ('d2000003-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567812', 'Sign-up & login screens', 'Build sign-up, login, forgot password screens.', 'todo', 'high', '2024-06-15', 'Demo User', NOW(), NOW()),
  ('d2000004-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567812', 'JWT auth integration', 'Wire up auth endpoints and secure token storage.', 'todo', 'high', '2024-06-22', 'Demo User', NOW(), NOW()),
  ('d2000005-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567813', 'Dashboard screen', 'Main dashboard with stats, recent activity, quick actions.', 'todo', 'high', '2024-07-15', 'Demo User', NOW(), NOW()),
  ('d2000006-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567813', 'Core feature screens', 'Implement the 3 primary feature screens.', 'todo', 'high', '2024-07-28', 'Demo User', NOW(), NOW()),
  ('d2000007-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567814', 'QA on iOS and Android', 'Full regression testing on physical devices.', 'todo', 'high', '2024-08-10', 'Demo User', NOW(), NOW()),
  ('d2000008-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567892', 'c1b2c3d4-e5f6-7890-abcd-ef1234567814', 'App Store submission', 'Prepare metadata, screenshots, and submit to both stores.', 'todo', 'medium', '2024-08-15', 'Demo User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Tasks for Project 3 (Brand Identity & Website) - all done
INSERT INTO tasks (id, project_id, milestone_id, title, description, status, priority, due_date, assigned_to, created_at, updated_at) VALUES
  ('d3000001-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567821', 'Brand questionnaire & brief', 'Send and review brand questionnaire with GreenLeaf team.', 'done', 'high', '2024-02-20', 'Demo User', NOW(), NOW()),
  ('d3000002-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567821', 'Mood boards', 'Create 3 mood board directions for client selection.', 'done', 'medium', '2024-02-25', 'Demo User', NOW(), NOW()),
  ('d3000003-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567822', 'Logo design - 3 concepts', 'Design 3 logo concepts and present for review.', 'done', 'high', '2024-03-10', 'Demo User', NOW(), NOW()),
  ('d3000004-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567822', 'Logo refinement & sign-off', 'Refine chosen concept and get final approval.', 'done', 'high', '2024-03-15', 'Demo User', NOW(), NOW()),
  ('d3000005-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567822', 'Brand guidelines document', 'Create comprehensive brand guidelines PDF.', 'done', 'medium', '2024-03-20', 'Demo User', NOW(), NOW()),
  ('d3000006-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567823', 'Website design mockups', 'Full mockups for all 8 pages in Figma.', 'done', 'high', '2024-04-05', 'Demo User', NOW(), NOW()),
  ('d3000007-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567823', 'Website development', 'Build website in Webflow/Next.js, responsive.', 'done', 'high', '2024-04-18', 'Demo User', NOW(), NOW()),
  ('d3000008-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567824', 'Go-live & DNS handover', 'Point domain, final checks, go live.', 'done', 'high', '2024-04-30', 'Demo User', NOW(), NOW()),
  ('d3000009-e5f6-7890-abcd-ef1234567001', 'b1b2c3d4-e5f6-7890-abcd-ef1234567893', 'c1b2c3d4-e5f6-7890-abcd-ef1234567824', 'Deliver asset package', 'Zip all brand assets (logos, fonts, icons) for client.', 'done', 'medium', '2024-05-01', 'Demo User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;
