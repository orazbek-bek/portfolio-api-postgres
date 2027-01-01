-- database/seed.sql — three fictional profiles (run once, after schema.sql)
INSERT INTO profiles (name, email, professional_title, bio) VALUES
  ('Daniyar Akhmetov', 'daniyar@example.com', 'Backend Developer', 'Designs REST APIs with Node.js and Express.'),
  ('Aruzhan Sadykova', 'aruzhan@example.com', 'Frontend Developer', 'Builds responsive web interfaces with React.'),
  ('Madina Serikova', 'madina@example.com', 'Data Analyst', 'Turns raw data into clear reports with SQL.');
